"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { MaskTitle, useReducedMotion } from "@/components/motion-ui";

type Photo = { src: string; alt: string; caption: string };

function Frame({ photo, index, progress, count }: { photo: Photo; index: number; progress: MotionValue<number>; count: number }) {
  // Each photograph pans slightly inside its frame, opposite to the travel of the strip.
  const centre = index / Math.max(count - 1, 1);
  const x = useTransform(progress, [centre - .5, centre + .5], ["7%", "-7%"]);
  return <figure className="ground-frame">
    <div className="ground-frame-media"><motion.div className="ground-frame-pan" style={{ x }}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 85vw, 52vw" className="cover-image" /></motion.div></div>
    <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{photo.caption}</figcaption>
  </figure>;
}

// A pinned section: vertical scroll drives the photographs sideways past the reader.
export function GroundGallery({ photos, href }: { photos: Photo[]; href: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: .4 });
  const x = useTransform(progress, (v) => -v * distance);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(photos.length - 1, Math.round(v * (photos.length - 1)))));

  useEffect(() => {
    const query = window.matchMedia("(min-width: 801px)");
    const measure = () => {
      setPinned(query.matches && !reduce);
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    query.addEventListener("change", measure);
    return () => { observer.disconnect(); query.removeEventListener("change", measure); };
  }, [reduce]);

  return <section ref={section} className={`ground-section ${pinned ? "is-pinned" : ""}`} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined} aria-label="Site photographs">
    <div className="ground-sticky">
      <div className="ground-head container">
        <div><span className="eyebrow">FROM THE SITE / CHINTAMANI ASHRAY</span><MaskTitle>Plots, roads, planting.<br /><em>Photographed on site.</em></MaskTitle></div>
        <div className="ground-meta">
          <span className="ground-count"><b>{String(active + 1).padStart(2, "0")}</b> / {String(photos.length).padStart(2, "0")}</span>
          <span className="ground-bar"><motion.span style={{ scaleX: pinned ? progress : 1 }} /></span>
          <Link href={href} className="text-link text-link-light"><span>OPEN THE PROJECT</span><ArrowUpRight size={19} strokeWidth={1.5} /></Link>
        </div>
      </div>
      <motion.div ref={track} className="ground-track" style={pinned ? { x } : undefined}>
        {photos.map((photo, index) => <Frame key={photo.src} photo={photo} index={index} progress={progress} count={photos.length} />)}
      </motion.div>
    </div>
  </section>;
}
