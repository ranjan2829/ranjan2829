"use client";

import { domAnimation, LazyMotion, m, MotionConfig, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

/**
 * San Francisco, New York, London, Dubai and Tokyo on one waterline, with the
 * landmarks at their real heights: Burj Khalifa 828 m down to the London Eye.
 * Built from public domain (CC0) drawings: openclipart.org/detail/ 237006, 308970,
 * 6944, 279645, 5326, 153361, 286667, 275637, 319829 and 313553.
 */
export function Skyline({ water = false, className = "" }: { water?: boolean; className?: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  // The further away a layer is, the less it keeps up with the page.
  const sun = useTransform(scrollYProgress, [0, 1], ["14%", "-14%"]);
  const far = useTransform(scrollYProgress, [0, 1], ["2.5%", "-2.5%"]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          ref={scene}
          {...(water ? { role: "img", "aria-label": "Skyline of San Francisco, New York, London, Dubai and Tokyo in front of a red sun, reflected in water" } : { "aria-hidden": true })}
          className={`pointer-events-none select-none overflow-hidden ${className}`}
        >
          <div className="relative aspect-[1600/520] overflow-hidden">
            <m.div style={{ y: sun }} className="absolute left-[64.5%] top-[21.5%] aspect-square w-[20.5%] rounded-full bg-alert" />
            <m.div style={{ y: far }} className="absolute inset-x-0 bottom-0">
              <Image src="/skyline/far.svg" alt="" width={1600} height={500} unoptimized loading={water ? "lazy" : "eager"} fetchPriority={water ? "auto" : "high"} className="h-auto w-full" />
            </m.div>
            <Image src="/skyline/near.svg" alt="" width={1600} height={500} unoptimized loading={water ? "lazy" : "eager"} fetchPriority={water ? "auto" : "high"} className="absolute inset-x-0 bottom-0 h-auto w-full" />
          </div>
          {water && <Image src="/skyline/water.svg" alt="" width={1600} height={180} unoptimized className="relative h-auto w-full bg-paper" />}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
