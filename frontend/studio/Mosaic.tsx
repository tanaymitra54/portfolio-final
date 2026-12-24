import { memo } from "react";

const STUD: Record<string, string> = {
  W: "#f6f7f5",
  K: "#16181a",
  R: "#d5303a",
  Y: "#f6b91c",
  G: "#2f9e55",
  B: "#1b5fc9",
  L: "#7fc4f0",
  S: "#8b9298",
  N: "#7a4a2b",
};

/** A picture made of studs, seen from above. Decorative: the project text says the same thing. */
export const Mosaic = memo(function Mosaic({ rows }: { rows: string[] }) {
  const w = rows[0].length;
  return (
    <svg className="mosaic" viewBox={`0 0 ${w * 10} ${rows.length * 10}`} aria-hidden="true">
      {rows.flatMap((row, y) =>
        Array.from(row, (ch, x) => (
          <g
            key={`${x},${y}`}
            className={ch === "." ? "stud stud-empty" : "stud"}
            style={ch === "." ? undefined : { transitionDelay: `${(x + (rows.length - y)) * 18}ms` }}
          >
            <rect x={x * 10} y={y * 10} width="10" height="10" fill={STUD[ch]} />
            <circle className="stud-shade" cx={x * 10 + 5.4} cy={y * 10 + 5.6} r="3.3" />
            <circle className="stud-top" cx={x * 10 + 5} cy={y * 10 + 5} r="3.1" fill={STUD[ch]} />
          </g>
        )),
      )}
    </svg>
  );
});
