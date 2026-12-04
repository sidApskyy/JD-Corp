"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion-ui";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 }), sy = useSpring(py, { stiffness: 60, damping: 20 });
  // Scrolling away: the wall recedes and the copy lifts off, like a camera pulling back.
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, .6], [1, 0]);
  const imgX = useTransform(sx, (v) => v * -14), imgY = useTransform(sy, (v) => v * -10);
  const glowX = useTransform(sx, (v) => v * 40), glowY = useTransform(sy, (v) => v * 30);

  function move(event: React.PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const b = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - b.left) / b.width - .5);
    py.set((event.clientY - b.top) / b.height - .5);
  }

  return (
    <section ref={ref} className="hero-static" aria-label="JD CORP introduction" onPointerMove={move} onPointerLeave={() => { px.set(0); py.set(0); }}>
      <motion.div className="hero-media" style={reduce ? undefined : { y: mediaY, scale: mediaScale }}>
        <motion.div className="hero-media-inner" style={reduce ? undefined : { x: imgX, y: imgY }}>
          <Image
            src="/images/WhatsApp Image 2026-10-30 at 10.29.18 PM.jpeg"
            alt="Illuminated walnut feature wall with the JD Corporation mark and polished stone floor"
            fill
            sizes="100vw"
            priority
            className="hero-static-image"
          />
        </motion.div>
      </motion.div>
      <motion.div className="hero-light-shimmer" aria-hidden="true" style={reduce ? undefined : { x: glowX, y: glowY }} />
      <div className="hero-dust" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      <div className="hero-veil" aria-hidden="true" />
      <motion.div className="hero-static-copy" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
        <span className="eyebrow hero-eyebrow-reveal">SEVEN BUSINESSES. ONE GROUP.</span>
        <h1 className="hero-title-reveal">
          <span className="hero-line-inner">Land to</span>
          <span className="hero-line-inner"><em>landmark.</em></span>
        </h1>
        <p className="hero-desc-reveal">
          Land, real estate, construction, investment, trade, hospitality and marketing: seven businesses that work as one, so the ground we secure becomes the place people arrive at.
        </p>
        <div className="hero-actions hero-actions-reveal">
          <Link className="button-dark hero-btn-gold" href="/#model">
            <span>SEE HOW IT CONNECTS</span> <ArrowUpRight size={17} />
          </Link>
          <Link className="button-line light hero-secondary" href="/contact">
            <span>START A CONVERSATION</span> <ArrowUpRight size={17} />
          </Link>
        </div>
      </motion.div>
      <a href="#group" className="hero-scroll-cue" aria-label="Scroll to content"><span /></a>
    </section>
  );
}
