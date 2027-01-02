import { skyline } from "@/lib/skyline";

/** The last thing on the page: five cities drawn as one line, as wide as the window. */
export function Skyline() {
  return (
    <footer>
      <svg viewBox="0 0 1600 150" role="img" aria-label="One skyline running through San Francisco, New York, London, Dubai and Tokyo" className="block h-auto w-full">
        <path d={skyline} fill="none" stroke="var(--ink)" vectorEffect="non-scaling-stroke" className="stroke-[0.6] md:stroke-[1.1]" />
      </svg>
    </footer>
  );
}
