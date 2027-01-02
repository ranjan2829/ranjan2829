import { NameLight } from "@/components/NameLight";

/** The name in solid type, with a program printed inside the letters. */
// Measured from Geist Bold at 100px with -5px tracking.
const box = { x: 7, width: 300.5, height: 88 };
const baseline = 72.6;
const size = 3.3;
const line = size * 1.25;

export function CodePortrait({ word, source, className }: { word: string; source: string; className?: string }) {
  const program = source.replace(/\s+/g, " ");
  const columns = Math.ceil(box.width / (size * 0.6)) + 1;
  const rows = Array.from({ length: Math.ceil(box.height / line) }, (_, row) => program.slice(row * columns, (row + 1) * columns));
  const type = { fontFamily: "var(--face-text)", fontWeight: 700, fontSize: 100, letterSpacing: -5 };

  const code = rows.map((text, row) => (
    <text key={row} x={box.x} y={(row + 1) * line} className="print-line" style={{ animationDelay: `${150 + row * 35}ms` }}>{text}</text>
  ));
  const print = { fontFamily: "var(--face-code)", fontSize: size, whiteSpace: "pre" } as const;

  return (
    <svg aria-hidden viewBox={`${box.x} 0 ${box.width} ${box.height}`} className={className}>
      <clipPath id="name-clip">
        <text y={baseline} style={type}>{word}</text>
      </clipPath>
      <text y={baseline} style={type} fill="var(--ink)">{word}</text>
      <g clipPath="url(#name-clip)" fill="var(--print)" style={print}>{code}</g>
      {/* The same letters in blue, seen only where the light falls. */}
      <radialGradient id="name-glow">
        <stop offset="35%" stopColor="#fff" />
        <stop offset="100%" stopColor="#fff" stopOpacity={0} />
      </radialGradient>
      <mask id="name-mask" maskUnits="userSpaceOnUse" x={box.x} y={0} width={box.width} height={box.height}>
        <NameLight radius={46} y={box.height / 2} />
      </mask>
      <g mask="url(#name-mask)">
        <text y={baseline} style={type} fill="var(--pencil)">{word}</text>
        <g clipPath="url(#name-clip)" fill="var(--paper)" style={print}>{code}</g>
      </g>
    </svg>
  );
}
