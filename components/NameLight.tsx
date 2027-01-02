"use client";

import { useEffect, useRef } from "react";

/** The light inside the name: it follows the pointer and goes out when it leaves. */
export function NameLight({ radius, y }: { radius: number; y: number }) {
  const light = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const circle = light.current;
    const svg = circle?.ownerSVGElement;
    if (!circle || !svg) return;
    const follow = (event: PointerEvent) => {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      circle.style.opacity = "1";
      circle.setAttribute("cx", String(point.x));
      circle.setAttribute("cy", String(point.y));
    };
    const leave = () => {
      circle.style.opacity = "0";
    };
    svg.addEventListener("pointermove", follow);
    svg.addEventListener("pointerleave", leave);
    return () => {
      svg.removeEventListener("pointermove", follow);
      svg.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <circle ref={light} cx={0} cy={y} r={radius} fill="url(#name-glow)" style={{ opacity: 0, transition: "opacity 400ms" }} />;
}
