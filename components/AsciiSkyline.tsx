import { Geist_Mono } from "next/font/google";
import art from "@/lib/skyline-ascii.json";

const mono = Geist_Mono({ subsets: ["latin"], weight: "700", display: "swap" });

/** One character is 6 units wide and 10 tall, which is the shape of a Geist Mono character at size 10. */
function Art({ cols, rows, className }: { cols: number; rows: string[]; className: string }) {
  return (
    <svg
      viewBox={`0 0 ${cols * 6} ${rows.length * 10}`}
      aria-hidden
      className={`h-auto w-full [&_text]:whitespace-pre ${mono.className} ${className}`}
      fill="#0d0907"
      fontSize={10}
      textRendering="geometricPrecision"
      style={{ letterSpacing: 0, fontVariantLigatures: "none" }}
    >
      {rows.map((row, i) => row && <text key={i} y={i * 10 + 7.75}>{row}</text>)}
    </svg>
  );
}

/** The landmarks as ASCII, drawn from the same photos as Skyline. Phones get fewer, larger characters. */
export function AsciiSkyline({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="ASCII art skyline of the Golden Gate Bridge, Transamerica Pyramid, Empire State Building, London Eye, Big Ben, Burj Khalifa, Tower Bridge, Tokyo Tower and Tokyo Skytree"
      className={`ascii mx-auto select-none ${className}`}
    >
      <Art {...art.wide} className="hidden sm:block" />
      <Art {...art.narrow} className="sm:hidden" />
    </div>
  );
}
