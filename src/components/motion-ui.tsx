"use client";

import { Children, Fragment, isValidElement, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { animate, motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Like motion's useReducedMotion, but reports `false` during hydration so server and client markup
// match, then updates to the real preference straight after.
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
}

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: .3 });
  if (reduce) return null;
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

const ease = [.16, 1, .3, 1] as const;

// Splits a title on <br /> and slides each line up from behind a mask as the heading enters view.
function titleLines(children: ReactNode) {
  const flat = Children.toArray(children).flatMap((child) => isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment ? Children.toArray(child.props.children) : [child]);
  const lines: ReactNode[][] = [[]];
  flat.forEach((node) => isValidElement(node) && node.type === "br" ? lines.push([]) : lines[lines.length - 1].push(node));
  return lines;
}

export function MaskTitle({ children, as = "h2", className }: { children: ReactNode; as?: "h1" | "h2"; className?: string }) {
  const reduce = useReducedMotion();
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  if (reduce) return as === "h1" ? <h1 className={className}>{children}</h1> : <h2 className={className}>{children}</h2>;
  return <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: .4 }} transition={{ staggerChildren: .1 }}>
    {titleLines(children).map((line, i) => <span className="mask-line" key={i}><motion.span className="mask-line-inner" variants={{ hidden: { y: "108%", rotate: 2 }, show: { y: "0%", rotate: 0, transition: { duration: 1.05, ease } } }}>{line}</motion.span></span>)}
  </Tag>;
}

// Each word brightens as the reader scrolls past it.
function Word({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [.13, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return <motion.span className="scroll-word" style={{ opacity, y }}>{children}</motion.span>;
}

export function ScrollWords({ lines }: { lines: { text: string; em?: boolean }[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start .85", "end .5"] });
  const total = lines.reduce((sum, line) => sum + line.text.split(" ").length, 0);
  let index = 0;
  return <p ref={ref} className="scroll-words">{lines.map((line, li) => {
    const words = line.text.split(" ").map((word) => {
      const i = index++;
      // Emphasis goes inside each word: gradient-clipped <em> text does not paint through transformed children.
      const content = line.em ? <em>{word}</em> : word;
      return reduce ? <span key={i} className="scroll-word">{content}</span> : <Word key={i} progress={scrollYProgress} range={[i / total, (i + 1) / total]}>{content}</Word>;
    });
    return <span key={li} className="scroll-words-line">{words}</span>;
  })}</p>;
}

// Images open from a thin seam and settle from a slight zoom.
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(false);
  if (reduce) return <div className={className}>{children}</div>;
  return <motion.div className={`clip-reveal ${shown ? "is-revealed" : ""} ${className ?? ""}`} initial={{ clipPath: "inset(18% 8% 18% 8%)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }} viewport={{ once: true, amount: .2 }} onViewportEnter={() => setShown(true)} transition={{ duration: 1.4, ease }}>{children}</motion.div>;
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: .6 });
  const reduce = useReducedMotion();
  const target = Number.parseInt(value, 10);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (reduce || !inView || Number.isNaN(target)) return;
    const controls = animate(0, target, { duration: 1.6, ease, onUpdate: (v) => setShown(String(Math.round(v)).padStart(value.length, "0")) });
    return () => controls.stop();
  }, [inView, reduce, target, value]);
  return <span ref={ref}>{shown}</span>;
}
