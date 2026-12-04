"use client";

import { useEffect } from "react";

const MAGNETIC = ".button-dark, .circle-arrow, .footer-cta, .header-contact, .gallery-nav-btn, .hero-scroll-cue";

// Key buttons lean gently towards a fine pointer. Renders nothing.
export function MagneticButtons() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let magnet: HTMLElement | null = null;
    const release = () => { if (magnet) magnet.style.translate = ""; magnet = null; };
    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>(MAGNETIC);
      if (target !== magnet) release();
      if (!target) return;
      magnet = target;
      const b = target.getBoundingClientRect();
      target.style.translate = `${(e.clientX - b.left - b.width / 2) * .28}px ${(e.clientY - b.top - b.height / 2) * .38}px`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => { window.removeEventListener("pointermove", onMove); document.documentElement.removeEventListener("pointerleave", release); release(); };
  }, []);
  return null;
}
