import { Geist_Mono } from "next/font/google";
import art from "@/lib/skyline-ascii.json";

const mono = Geist_Mono({ subsets: ["latin"], weight: "900", display: "swap" });

/**
 * One character is 6 units wide and 10 tall, which is the shape of a Geist Mono character at size 10.
 * Spaces are non-breaking because browsers collapse ordinary ones in SVG text.
 */
function Art({ size, repeat, className }: { size: keyof typeof art; repeat: boolean; className: string }) {
  const { cols, rows } = art[size];
  const id = `skyline-${size}`;
  return (
    <svg
      viewBox={`0 0 ${cols * 6} ${rows.length * 10}`}
      aria-hidden
      className={`h-auto w-full ${mono.className} ${className}`}
      fill="#000"
      fontSize={10}
      textRendering="geometricPrecision"
      style={{ letterSpacing: 0, fontVariantLigatures: "none" }}
    >
      {repeat ? (
        <use href={`#${id}`} />
      ) : (
        <g id={id}>{rows.map((row, i) => row && <text key={i} y={i * 10 + 7.75}>{row.replaceAll(" ", "\u00a0")}</text>)}</g>
      )}
    </svg>
  );
}

/**
 * One continuous skyline of famous landmarks in ASCII, drawn from real photos. They are in true height order,
 * with the Burj Khalifa tallest, but the height differences are reduced so Big Ben stays readable beside it.
 * The Golden Gate Bridge is drawn in profile instead of traced, because an angled photo of it does not read as ASCII.
 * Phones get fewer, larger characters. `repeat` redraws the first skyline on the page without sending it twice.
 * All photos are public domain (CC0 or PDM):
 * rawpixel.com/image/ 6038250, 3295266, 6078409, 6079284, 6030861 and 3299845;
 * flickr.com/photos/ 186782413@N06/51404144021, 79191095@N00/55715107134 and 143278300@N03/55678483286.
 */
export function AsciiSkyline({ repeat = false, className = "" }: { repeat?: boolean; className?: string }) {
  const label = repeat
    ? { "aria-hidden": true }
    : {
        role: "img",
        "aria-label":
          "ASCII art skyline of the Golden Gate Bridge, Transamerica Pyramid, Empire State Building, London Eye, Big Ben, Burj Khalifa, Tower Bridge, Tokyo Tower and Tokyo Skytree",
      };
  return (
    <div {...label} className={`mx-auto select-none ${className}`}>
      <Art size="wide" repeat={repeat} className="hidden sm:block" />
      <Art size="narrow" repeat={repeat} className="sm:hidden" />
    </div>
  );
}
