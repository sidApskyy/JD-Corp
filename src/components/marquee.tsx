"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useReducedMotion } from "@/components/motion-ui";

const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

// An endless band of the seven businesses. It drifts on its own and surges with scroll speed,
// reversing when the reader scrolls back up.
export function Marquee({ items, speed = 2.2 }: { items: string[]; speed?: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [6, -6]);
  const direction = useRef(-1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) direction.current = 1; else if (f > 0) direction.current = -1;
    baseX.set(baseX.get() + direction.current * speed * (delta / 1000) * (1 + Math.abs(f)));
  });
  const row = items.map((item, i) => <span key={item} className={`marquee-item ${i % 2 ? "is-outline" : ""}`}>{item}<i aria-hidden="true">✦</i></span>);
  return <div className="marquee" aria-label={items.join(", ")} role="marquee">
    <motion.div className="marquee-track" style={reduce ? undefined : { x, skewX: skew }} aria-hidden="true">{row}{row.map((el, i) => <span key={`b${i}`} className={el.props.className}>{el.props.children}</span>)}</motion.div>
  </div>;
}
