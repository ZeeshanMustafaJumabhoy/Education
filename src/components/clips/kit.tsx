import type { CSSProperties, ReactNode } from "react";

/** One short scene, drawn in a 360 x 240 box. Each drawing's resting state is its final picture. */
export type Scene = { captions: [string, string, string]; art: ReactNode };

/** When each of the three captions, and its part of the picture, begins (seconds). */
export const BEATS = [0.3, 2.9, 5.4] as const;

export const ink = { stroke: "#111827", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const line = (stroke: string, strokeWidth = 4) => ({ fill: "none", stroke, strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/** Start delay in seconds. */
export const at = (s: number, more?: CSSProperties): CSSProperties => ({ animationDelay: `${s}s`, ...more });
/** Where a moving thing starts, measured from where it ends. */
export const from = (x: number, y: number) => ({ "--from-x": `${x}px`, "--from-y": `${y}px` }) as CSSProperties;

export const floor = <path d="M0 214h360v26H0Z" fill="#ffffff" opacity={0.08} />;

export const Pop = ({ t, children }: { t: number; children: ReactNode }) => <g className="clip-pop" style={at(t)}>{children}</g>;
export const Rise = ({ t, children }: { t: number; children: ReactNode }) => <g className="clip-rise" style={at(t)}>{children}</g>;
/** Travels into place from an offset. */
export const Move = ({ t, x, y = 0, children }: { t: number; x: number; y?: number; children: ReactNode }) => (
  <g className="clip-sort" style={at(t, from(x, y))}>{children}</g>
);
/** Shows for a while, then leaves. */
export const Flash = ({ t, children }: { t: number; children: ReactNode }) => (
  <g className="clip-flash" style={at(t)} opacity={0}>{children}</g>
);
export const Draw = ({ t, d, color, width = 4 }: { t: number; d: string; color: string; width?: number }) => (
  <path className="clip-draw" style={at(t)} pathLength={1} d={d} {...line(color, width)} />
);

export function Person({ x, y = 148, shirt, skin = "#f6c9a0", hair = "#1f2937", hood, long, coat, cap, sad, scale = 1 }: {
  x: number; y?: number; shirt: string; skin?: string; hair?: string; hood?: boolean; long?: boolean; coat?: boolean; cap?: string; sad?: boolean; scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {long && <path d="M-26 36C-34-40 34-40 26 36Z" fill={hair} {...ink} />}
      <path d="M-34 66C-34 30-20 18 0 18s34 12 34 48Z" fill={coat ? "#f8fafc" : shirt} {...ink} />
      {coat && <path d="M-9 20 0 40l9-20Z" fill={shirt} {...ink} />}
      {hood && <path d="M-32 14C-36-44 36-44 32 14 20 30-20 30-32 14Z" fill={shirt} {...ink} />}
      <circle r={22} fill={skin} {...ink} />
      {hood ? (
        <path d="M-20-6C-10-26 10-26 20-6Z" fill="#030712" />
      ) : (
        <path d="M-22-2C-28-34 28-36 22-2 12-14-4-12-10-18-12-8-18-4-22-2Z" fill={hair} {...ink} />
      )}
      {cap && <path d="M-23-10C-22-36 22-36 23-10Z" fill={cap} {...ink} />}
      <circle cx={-8} cy={2} r={3} fill="#111827" />
      <circle cx={8} cy={2} r={3} fill="#111827" />
      <path d={hood ? "M-7 13q9 1 15-4" : sad ? "M-7 14q7-7 14 0" : "M-7 10q7 8 14 0"} {...line("#111827", 3)} />
    </g>
  );
}

export function Label({ x, y, fill = "#fff", size = 13, children }: { x: number; y: number; fill?: string; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={fill} fontSize={size} fontWeight={800}>
      {children}
    </text>
  );
}

export function Icon({ x, y, size = 28, children }: { x: number; y: number; size?: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size}>
      {children}
    </text>
  );
}

/** A coloured tag centred on x, y. */
export function Pill({ x, y, text, fill = "#16a34a", color = "#fff", width }: { x: number; y: number; text: string; fill?: string; color?: string; width?: number }) {
  const w = width ?? text.length * 7.6 + 22;
  return (
    <>
      <rect x={x - w / 2} y={y - 14} width={w} height={28} rx={14} fill={fill} {...ink} />
      <Label x={x} y={y + 5} fill={color}>{text}</Label>
    </>
  );
}

/** A speech bubble. `tail` is the x position its point reaches down to. */
export function Bubble({ x, y, width, lines, tail, fill = "#fff" }: { x: number; y: number; width: number; lines: string[]; tail: number; fill?: string }) {
  const height = lines.length * 17 + 14;
  return (
    <>
      <path d={`M${tail - 8} ${y + height - 2}L${tail} ${y + height + 16}L${tail + 10} ${y + height - 2}`} fill={fill} {...ink} />
      <rect x={x} y={y} width={width} height={height} rx={10} fill={fill} {...ink} />
      <rect x={tail - 7} y={y + height - 4} width={15} height={3} fill={fill} />
      {lines.map((text, i) => (
        <Label key={text} x={x + width / 2} y={y + 20 + i * 17} fill="#111827">{text}</Label>
      ))}
    </>
  );
}

/** A sheet of paper with a few written lines. */
export function Doc({ x, y, width = 46, height = 56, color = "#475569", fill = "#fff" }: { x: number; y: number; width?: number; height?: number; color?: string; fill?: string }) {
  const rows = Math.floor((height - 18) / 10);
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx={5} fill={fill} {...ink} />
      {Array.from({ length: rows + 1 }, (_, i) => (
        <path key={i} d={`M${x + 8} ${y + 12 + i * 10}h${width - (i === rows ? 24 : 16)}`} {...line(color, 3)} />
      ))}
    </>
  );
}

/** A plain rounded box. */
export const Box = ({ x, y, width, height, fill, rx = 8 }: { x: number; y: number; width: number; height: number; fill: string; rx?: number }) => (
  <rect x={x} y={y} width={width} height={height} rx={rx} fill={fill} {...ink} />
);

export function Tick({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#16a34a" {...ink} />
      <path d={`M${x - r * 0.45} ${y}l${r * 0.32} ${r * 0.36} ${r * 0.6}-${r * 0.7}`} {...line("#fff", r * 0.24)} />
    </>
  );
}
