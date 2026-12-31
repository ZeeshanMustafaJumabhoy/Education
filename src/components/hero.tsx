/**
 * Original anime-style heroes, one per field. Drawn for this project: no
 * existing comic or anime character, logo or name is used.
 */
type Look = { hair: string; hairPath: string; suit: string; cape: string; emblem: string; visor?: boolean };

const spiky = "M52 82 40 46 66 56 70 22 92 46 112 14 120 46 150 26 140 60 164 56 148 84 140 66 122 74 112 56 96 74 84 60 68 78 64 66Z";
const long = "M54 76C50 24 150 24 146 76L156 140 134 128 138 76C120 74 108 62 102 50 92 68 76 76 62 78L66 128 44 140Z";
const bob = "M52 90C40 26 160 26 148 90L150 112 132 108 134 74 66 74 68 108 50 112Z";
const swept = "M54 80C48 28 118 18 146 40L170 34 156 52C162 62 154 80 146 86 140 60 112 66 92 52 84 66 70 72 58 76Z";
const bun = "M54 82C50 36 82 34 90 36 78 10 122 10 110 36 118 34 150 40 146 82 130 68 112 62 100 56 88 68 70 70 54 82Z";

const looks: Record<string, Look> = {
  // The two characters a visitor can choose on the welcome form.
  trailblazer: { hair: "#1f2937", hairPath: spiky, suit: "#1d4ed8", cape: "#dc2626", emblem: "M108 150l-22 26h12l-6 20 24-30h-13Z" },
  visionary: { hair: "#4c1d95", hairPath: long, suit: "#be185d", cape: "#7c3aed", emblem: "M100 152l8 16 18 2-13 12 4 17-17-9-17 9 4-17-13-12 18-2Z" },
  "computer-science": { hair: "#22d3ee", hairPath: spiky, suit: "#1d4ed8", cape: "#4338ca", emblem: "M88 160l-10 10 10 10M112 160l10 10-10 10M104 156l-8 28", visor: true },
  law: { hair: "#1f2937", hairPath: swept, suit: "#9f1239", cape: "#d97706", emblem: "M100 154v30M84 160h32M84 160l-7 14h14ZM116 160l-7 14h14Z" },
  medical: { hair: "#2dd4bf", hairPath: bob, suit: "#0f766e", cape: "#e2e8f0", emblem: "M94 156h12v10h10v12h-10v10H94v-10H84v-12h10Z" },
  psychology: { hair: "#e879f9", hairPath: long, suit: "#6d28d9", cape: "#a855f7", emblem: "M100 184c-22-14-22-30-9-30 5 0 8 4 9 7 1-3 4-7 9-7 13 0 13 16-9 30Z" },
  education: { hair: "#c2410c", hairPath: bun, suit: "#b45309", cape: "#7c2d12", emblem: "M100 152l8 16 18 2-13 12 4 17-17-9-17 9 4-17-13-12 18-2Z" },
  business: { hair: "#facc15", hairPath: swept, suit: "#166534", cape: "#ca8a04", emblem: "M82 178l14-16 10 10 16-20M112 152h10v10" },
  "accounts-finance": { hair: "#0f172a", hairPath: spiky, suit: "#0e7490", cape: "#155e75", emblem: "M86 156h28v30H86ZM92 166h16M92 176h16", visor: true },
  engineering: { hair: "#fb923c", hairPath: bob, suit: "#374151", cape: "#ea580c", emblem: "M100 158a12 12 0 1 1-.1 0M100 148v10M100 182v10M78 170h10M112 170h10M84 154l8 8M108 178l8 8M116 154l-8 8M92 178l-8 8" },
  emerging: { hair: "#f472b6", hairPath: long, suit: "#be185d", cape: "#7c3aed", emblem: "M86 186c10 4 14-4 12-10l22-24-6-6-22 24c-8 0-6 12-6 16Z" },
  media: { hair: "#7c2d12", hairPath: bun, suit: "#b91c1c", cape: "#1e3a8a", emblem: "M92 152h16v22a8 8 0 0 1-16 0ZM84 172a16 16 0 0 0 32 0M100 188v8" },
};

export function Hero({ field, label, className = "" }: { field: string; label?: string; className?: string }) {
  const look = looks[field] ?? looks["computer-science"];
  const ink = { stroke: "#111827", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

  return (
    <svg viewBox="0 0 200 220" className={className} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <circle className="aura" cx="100" cy="118" r="88" fill="var(--spark, #22d3ee)" opacity="0.14" />
      <g className="float">
        <path className="cape" d="M70 128C40 150 26 186 18 212L62 202 100 214 138 202 182 212C174 186 160 150 130 128Z" fill={look.cape} {...ink} />
        <path d="M62 214C62 160 72 132 100 132S138 160 138 214Z" fill={look.suit} {...ink} />
        <path d={look.emblem} fill="none" stroke="#fde047" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M58 78C58 40 142 40 142 78 142 114 118 134 100 134S58 114 58 78Z" fill="#f6c9a0" {...ink} />
        <g className="blink">
          {[82, 118].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={90} rx={9} ry={12} fill="#111827" />
              <ellipse cx={x} cy={93} rx={6} ry={7} fill={look.suit} />
              <circle cx={x + 3} cy={85} r={3.5} fill="#fff" />
              <circle cx={x - 3} cy={95} r={1.8} fill="#fff" />
            </g>
          ))}
        </g>
        <path d="M72 74 92 78M128 74 108 78M90 114Q100 122 112 112" fill="none" {...ink} />
        <path d="M68 104h9M123 104h9" stroke="#f472b6" strokeWidth={4} strokeLinecap="round" />
        {look.visor && <path d="M62 80h76l-6 22-26-2-6-8-6 8-26 2Z" fill="#22d3ee" fillOpacity={0.35} {...ink} />}
        <path d={look.hairPath} fill={look.hair} {...ink} />
      </g>
      {[[24, 40], [176, 96], [30, 132]].map(([x, y], i) => (
        <path
          key={x}
          className="twinkle"
          style={{ animationDelay: `${i * 0.5}s` }}
          d={`M${x} ${y - 11}l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z`}
          fill="#fde047"
        />
      ))}
    </svg>
  );
}
