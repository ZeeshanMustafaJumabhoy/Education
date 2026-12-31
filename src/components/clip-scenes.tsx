import type { CSSProperties, ReactNode } from "react";

/** One short scene per sub field, drawn in a 360 x 240 box. Each drawing's resting state is its final picture. */
export type Scene = { captions: [string, string, string]; art: ReactNode };

const ink = { stroke: "#111827", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Start delay in seconds. */
const at = (s: number, more?: CSSProperties): CSSProperties => ({ animationDelay: `${s}s`, ...more });

function Person({ x, y, shirt, skin = "#f6c9a0", hair = "#1f2937", hood }: { x: number; y: number; shirt: string; skin?: string; hair?: string; hood?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-34 66C-34 30-20 18 0 18s34 12 34 48Z" fill={shirt} {...ink} />
      {hood && <path d="M-32 14C-36-44 36-44 32 14 20 30-20 30-32 14Z" fill={shirt} {...ink} />}
      <circle r={22} fill={skin} {...ink} />
      {hood ? (
        <path d="M-20-6C-10-26 10-26 20-6Z" fill="#030712" />
      ) : (
        <path d="M-22-2C-28-34 28-36 22-2 12-14-4-12-10-18-12-8-18-4-22-2Z" fill={hair} {...ink} />
      )}
      <circle cx={-8} cy={2} r={3} fill="#111827" />
      <circle cx={8} cy={2} r={3} fill="#111827" />
      <path d={hood ? "M-7 13q9 1 15-4" : "M-7 10q7 8 14 0"} fill="none" {...ink} />
    </g>
  );
}

function Label({ x, y, fill = "#fff", size = 13, children }: { x: number; y: number; fill?: string; size?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={fill} fontSize={size} fontWeight={800}>
      {children}
    </text>
  );
}

const floor = <path d="M0 214h360v26H0Z" fill="#ffffff" opacity={0.08} />;

const ai: ReactNode = (
  <>
    {floor}
    <Person x={46} y={148} shirt="#2563eb" />
    <rect x={20} y={192} width={64} height={24} rx={4} fill="#94a3b8" {...ink} />
    <g className="clip-pop" style={at(0.4)}>
      <path d="M26 40h104a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H74l-20 18 4-18H26a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8Z" fill="#fff" {...ink} />
      <Label x={78} y={63} fill="#111827">How do stars</Label>
      <Label x={78} y={80} fill="#111827">shine?</Label>
    </g>
    {[0, 1, 2].map((i) => (
      <g key={i} className="clip-rise" style={at(1.6 + i * 0.25)}>
        <rect x={292} y={52 + i * 52} width={46} height={42} rx={5} fill="#fef3c7" {...ink} />
        <path d={`M301 ${64 + i * 52}h28M301 ${73 + i * 52}h28M301 ${82 + i * 52}h18`} fill="none" stroke="#b45309" strokeWidth={3} strokeLinecap="round" />
      </g>
    ))}
    {/* Retrieval: the most useful pages fly into the model. */}
    {[73, 125, 177].map((y, i) => (
      <g key={y}>
        <path className="clip-draw" style={at(3 + i * 0.2)} pathLength={1} d={`M292 ${y}Q250 ${y} 214 122`} fill="none" stroke="#22d3ee" strokeWidth={3} />
        <circle className="clip-fly" style={at(3 + i * 0.2, { "--from-x": "78px", "--from-y": `${y - 122}px` } as CSSProperties)} cx={214} cy={122} r={6} fill="#fde047" />
      </g>
    ))}
    <g className="clip-pop" style={at(1)}>
      <rect x={154} y={92} width={60} height={60} rx={12} fill="#1d4ed8" {...ink} />
      <path d="M166 92v-10M184 92v-10M202 92v-10M166 162v-10M184 162v-10M202 162v-10" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      <Label x={184} y={129} size={19}>LLM</Label>
    </g>
    <g className="clip-pop" style={at(3.4)}>
      <Label x={256} y={40} size={17} fill="#fde047">RAG</Label>
    </g>
    <g className="clip-pop" style={at(5.4)}>
      <path d="M98 162h154a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H98a8 8 0 0 1-8-8v-34a8 8 0 0 1 8-8Z" fill="#dcfce7" {...ink} />
      <Label x={175} y={183} fill="#14532d">Gravity squeezes gas</Label>
      <Label x={175} y={201} fill="#14532d">until it glows ✓</Label>
    </g>
  </>
);

const code = [[92, "#f472b6"], [128, "#4ade80"], [70, "#22d3ee"], [110, "#fde047"], [84, "#4ade80"]] as const;

const software: ReactNode = (
  <>
    {floor}
    <rect x={88} y={34} width={176} height={126} rx={10} fill="#020617" stroke="#cbd5e1" strokeWidth={6} />
    <path d="M160 163h32l8 24h-48Z" fill="#cbd5e1" />
    {code.map(([width, colour], i) => (
      <rect key={i} className="clip-grow" style={at(0.4 + i * 0.45)} x={i % 2 ? 122 : 106} y={52 + i * 20} width={width} height={8} rx={4} fill={colour} />
    ))}
    {/* A bug shows up, gets caught, and leaves. */}
    <g className="clip-bug" style={at(2.9)} opacity={0}>
      <text x={226} y={112} textAnchor="middle" fontSize={28}>🐞</text>
      <circle cx={226} cy={103} r={21} fill="none" stroke="#fde047" strokeWidth={5} />
      <path d="M241 118l18 18" stroke="#fde047" strokeWidth={7} strokeLinecap="round" />
    </g>
    <Person x={42} y={148} shirt="#7c3aed" skin="#d9a074" />
    <rect x={20} y={200} width={70} height={14} rx={5} fill="#94a3b8" {...ink} />
    <g className="clip-rise" style={at(5.2)}>
      <rect x={284} y={68} width={60} height={112} rx={12} fill="#fff" {...ink} />
      <rect x={292} y={86} width={44} height={24} rx={5} fill="#60a5fa" />
      <rect x={292} y={116} width={20} height={20} rx={5} fill="#f472b6" />
      <rect x={316} y={116} width={20} height={20} rx={5} fill="#4ade80" />
      <rect x={292} y={146} width={44} height={14} rx={7} fill="#fde047" />
    </g>
    <g className="clip-pop" style={at(6.2)}>
      <rect x={264} y={188} width={92} height={28} rx={14} fill="#16a34a" {...ink} />
      <Label x={310} y={207}>App is live ✓</Label>
    </g>
  </>
);

const cyber: ReactNode = (
  <>
    {floor}
    <Person x={40} y={148} shirt="#374151" skin="#e5b48a" hood />
    <Label x={42} y={94} fill="#fca5a5">Attacker</Label>
    <Person x={322} y={148} shirt="#0891b2" />
    <Label x={320} y={104} fill="#a5f3fc">Defender</Label>
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={220} y={66 + i * 48} width={60} height={40} rx={6} fill="#1e293b" stroke="#cbd5e1" strokeWidth={3} />
          <path d={`M230 ${86 + i * 48}h24`} stroke="#64748b" strokeWidth={4} strokeLinecap="round" />
          <circle className="clip-alarm" style={at(1.2)} cx={268} cy={86 + i * 48} r={5} fill="#4ade80" />
        </g>
      ))}
    </g>
    {/* Attack packets travel to the shield and stop there. */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i} className="clip-attack" style={at(1 + i * 0.6, { "--to-y": `${(i % 3) * 30 - 30}px` } as CSSProperties)} opacity={0}>
        <rect x={74} y={136} width={22} height={18} rx={4} fill="#ef4444" {...ink} />
        <Label x={85} y={150}>!</Label>
      </g>
    ))}
    <g className="clip-pop" style={at(3)}>
      <path d="M182 62q22 14 34 10v56q-2 48-34 68-32-20-34-68V72q12 4 34-10Z" fill="#22d3ee" fillOpacity={0.9} {...ink} />
      <path d="M169 130v-10a13 13 0 0 1 26 0v10" fill="none" {...ink} strokeWidth={6} />
      <rect x={162} y={128} width={40} height={32} rx={6} fill="#fde047" {...ink} />
    </g>
    <g className="clip-pop" style={at(5.6)}>
      <rect x={122} y={14} width={122} height={30} rx={15} fill="#16a34a" {...ink} />
      <Label x={183} y={34}>Attack blocked ✓</Label>
    </g>
  </>
);

const bars = [46, 68, 60, 96, 128];

const data: ReactNode = (
  <>
    {floor}
    <Person x={42} y={148} shirt="#db2777" skin="#c68a5e" />
    <path d="M100 40v162h230" fill="none" stroke="#cbd5e1" strokeWidth={4} strokeLinecap="round" />
    {/* Loose numbers gather into the chart. */}
    {Array.from({ length: 20 }, (_, i) => {
      const bar = i % 5;
      const x = 128 + bar * 42;
      const y = 196 - ((Math.floor(i / 4) + 0.5) * bars[bar]) / 4;
      const from = { "--from-x": `${((i * 73) % 220) + 100 - x}px`, "--from-y": `${((i * 47) % 150) + 30 - y}px` } as CSSProperties;
      return <circle key={i} className="clip-gather" style={at(0.3 + (i % 4) * 0.15, from)} cx={x} cy={y} r={5} fill="#fde047" opacity={0} />;
    })}
    {bars.map((height, i) => (
      <rect key={i} className="clip-up" style={at(2.6 + i * 0.2)} x={114 + i * 42} y={201 - height} width={28} height={height} rx={4} fill="#38bdf8" {...ink} />
    ))}
    <path className="clip-draw" style={at(4.2)} pathLength={1} d="M128 146L170 124L212 132L254 96L296 64" fill="none" stroke="#f472b6" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <g className="clip-pop" style={at(5.6)}>
      <circle cx={300} cy={34} r={24} fill="#fde047" {...ink} />
      <text x={300} y={43} textAnchor="middle" fontSize={26}>💡</text>
      <Label x={196} y={38} size={15} fill="#fde047">Found the pattern!</Label>
    </g>
  </>
);

// Unsorted heights, and the place each one belongs once sorted.
const pile = [88, 40, 116, 64, 28, 100, 52];
const sorted = [...pile].sort((a, b) => a - b);

const computing: ReactNode = (
  <>
    {floor}
    <Person x={42} y={148} shirt="#059669" />
    <g className="clip-pop" style={at(0.3)}>
      <rect x={92} y={18} width={172} height={30} rx={8} fill="#020617" stroke="#22d3ee" strokeWidth={3} />
      <Label x={178} y={38} fill="#a5f3fc">sort(small → big)</Label>
    </g>
    {pile.map((height, i) => {
      const place = sorted.indexOf(height);
      const x = 96 + place * 34;
      return (
        <g key={height} className="clip-sort" style={at(1.6 + place * 0.35, { "--from-x": `${(i - place) * 34}px` } as CSSProperties)}>
          <rect x={x} y={180 - height} width={28} height={height} rx={4} fill="#a78bfa" {...ink} />
          <Label x={x + 14} y={197}>{height}</Label>
        </g>
      );
    })}
    <g className="clip-pop" style={at(5.4)}>
      <circle cx={42} cy={52} r={26} fill="#16a34a" {...ink} />
      <path d="M30 52l9 10 16-20" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <Label x={44} y={96} size={12}>Fast, correct</Label>
    </g>
  </>
);

/** Keyed by `field/sub-field`. Sub fields without an entry show no clip. */
export const scenes: Record<string, Scene> = {
  "computer-science/artificial-intelligence": {
    captions: ["A person asks the AI a question.", "It searches documents for useful pages (RAG).", "The language model (LLM) writes an answer from them."],
    art: ai,
  },
  "computer-science/software-engineering": {
    captions: ["They write code, line by line.", "They find bugs and fix them.", "The finished app reaches people's phones."],
    art: software,
  },
  "computer-science/cyber-security": {
    captions: ["An attacker tries to break into a system.", "The defender puts up protection.", "The attack is stopped and people's data stays safe."],
    art: cyber,
  },
  "computer-science/data-science": {
    captions: ["They collect lots of numbers.", "They turn them into charts.", "They spot a pattern that helps people decide."],
    art: data,
  },
  "computer-science/computer-science": {
    captions: ["They study how computers solve problems.", "They design step-by-step methods called algorithms.", "A good method is both fast and correct."],
    art: computing,
  },
};
