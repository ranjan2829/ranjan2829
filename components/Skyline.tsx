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
export function Skyline({ decorative = false, className = "" }: { decorative?: boolean; className?: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start end", "end start"] });
  // The far buildings keep up with the page a little less than the near ones.
  const far = useTransform(scrollYProgress, [0, 1], ["1.5%", "-1.5%"]);
  const load = decorative ? ({ loading: "eager", fetchPriority: "high" } as const) : ({ loading: "lazy" } as const);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          ref={scene}
          {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Skyline of San Francisco, New York, London, Dubai and Tokyo" })}
          className={`skyline pointer-events-none relative mx-auto aspect-[1600/510] max-w-[62rem] select-none overflow-hidden ${className}`}
        >
          <m.div style={{ y: far }} className="absolute inset-x-0 bottom-0">
            <Image src="/skyline/far.svg" alt="" width={1600} height={500} unoptimized {...load} className="h-auto w-full" />
          </m.div>
          <Image src="/skyline/near.svg" alt="" width={1600} height={500} unoptimized {...load} className="absolute inset-x-0 bottom-0 h-auto w-full" />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
