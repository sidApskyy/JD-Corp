"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion-ui";

const studies = [
  { src: "/images/office-map-detail.jpg", alt: "Backlit world-map panel in warm brass light on a walnut wall", label: "01 / THE MAP WALL", note: "Backlit brass on walnut", ratio: "3/4" },
  { src: "/images/office-desk-detail.jpg", alt: "Polished executive desk detail in warm light", label: "02 / THE DESK", note: "Polished stone, quiet order", ratio: "4/5" },
  { src: "/images/office-light-detail.jpg", alt: "Concealed warm lighting inside dark walnut joinery", label: "03 / CONCEALED LIGHT", note: "Warm strips in dark joinery", ratio: "3/4" },
  { src: "/images/office-shelf-detail.jpg", alt: "Illuminated walnut shelving with brass objects", label: "04 / THE SHELVES", note: "Objects with a point of view", ratio: "4/5" },
];

function Study({ item, progress, index }: { item: (typeof studies)[number]; progress: MotionValue<number>; index: number }) {
  const reduce = useReducedMotion();
  // Alternate directions so the strip drifts like pages in a folio.
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [index % 2 ? 34 : -22, index % 2 ? -34 : 22]);
  return (
    <motion.figure className="study" style={{ y }}>
      <div className="study-frame" style={{ aspectRatio: item.ratio }}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width: 800px) 80vw, 24vw" className="cover-image study-img" />
      </div>
      <figcaption><span>{item.label}</span>{item.note}</figcaption>
    </motion.figure>
  );
}

// A curated, image-led strip: the office in close detail, drifting gently with the scroll.
export function GalleryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <div className="gallery-strip-grid" ref={ref}>
      {studies.map((item, index) => <Study key={item.src} item={item} progress={scrollYProgress} index={index} />)}
    </div>
  );
}
