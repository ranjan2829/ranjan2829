/** The name in solid type, with a program printed inside the letters. */
const box = { x: 6.5, y: 0, width: 337.8, height: 99 };

function Lettering({ word, program, size, className }: { word: string; program: string; size: number; className: string }) {
  const clip = `name-${size}`;
  const line = size * 1.25;
  const columns = Math.ceil(box.width / (size * 0.6)) + 1;
  const rows = Array.from({ length: Math.ceil(box.height / line) }, (_, row) => program.slice(row * columns, (row + 1) * columns));
  const type = { fontFamily: "var(--face-text)", fontWeight: 800, fontSize: 100 };

  return (
    <svg aria-hidden viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`} className={`w-full select-none ${className}`}>
      <clipPath id={clip}>
        <text y={79.5} style={type}>{word}</text>
      </clipPath>
      <text y={79.5} style={type} fill="var(--ink)">{word}</text>
      <g clipPath={`url(#${clip})`} fill="var(--print)" style={{ fontFamily: "var(--face-code)", fontSize: size, whiteSpace: "pre" }}>
        {rows.map((text, row) => (
          <text key={row} x={box.x} y={(row + 1) * line}>{text}</text>
        ))}
      </g>
    </svg>
  );
}

export function CodePortrait({ word, source }: { word: string; source: string }) {
  const program = source.replace(/\s+/g, " ");
  return (
    <>
      <Lettering word={word} program={program} size={5.5} className="sm:hidden" />
      <Lettering word={word} program={program} size={2.9} className="hidden sm:block" />
    </>
  );
}
