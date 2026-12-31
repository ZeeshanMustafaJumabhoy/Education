import type { CSSProperties } from "react";
import { fields } from "@/lib/content";
import { FairBadge } from "./fair-badge";

/**
 * Opening animation: a confused student meets a mentor who draws a roadmap with a
 * stop for every field.
 * Both characters are original. CSS runs the scenes (see globals.css), so it
 * ends by itself even before the page has become interactive.
 */

// Runs before the page is drawn. It decides whether the intro plays (home page,
// first visit, motion allowed) and handles Skip, Escape and the end.
const script = `(function () {
  var root = document.documentElement;
  if (location.pathname !== "/" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (localStorage.getItem("game:still") === "yes" || localStorage.getItem("game:intro")) return;
    localStorage.setItem("game:intro", "seen");
  } catch (e) {}
  function end() { root.removeAttribute("data-intro"); }
  root.setAttribute("data-intro", "");
  addEventListener("animationend", function (e) { if (e.animationName === "intro-out") end(); });
  addEventListener("click", function (e) { if (e.target.closest("[data-intro-skip]")) end(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") end(); });
})();`;

export function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

const ink = { stroke: "#111827", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const icons: Record<string, string> = {
  "computer-science": "💻",
  law: "⚖️",
  medical: "🩺",
  psychology: "🧠",
  education: "🎓",
  business: "💼",
  "accounts-finance": "📊",
  engineering: "⚙️",
  emerging: "🚀",
  media: "🎙️",
};

// The road: a start beside the student, one stop per field, then the goal.
const route = [[112, 392], [180, 344], [142, 288], [198, 246], [288, 232], [308, 166], [228, 138], [140, 170], [52, 136], [90, 64], [196, 80], [306, 40]];

/** A smooth curve through every point (Catmull-Rom written as Bezier curves). */
const road = route.slice(1).reduce((d, [x, y], i) => {
  const [a, b, c, e] = [route[i - 1] ?? route[i], route[i], [x, y], route[i + 2] ?? [x, y]];
  return `${d}C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${x} ${y}`;
}, `M${route[0][0]} ${route[0][1]}`);

// The road takes DRAW seconds from START; each stop appears as the road reaches it.
const START = 1.8;
const DRAW = 3.4;
const reached = (i: number) => `${(START + (DRAW * i) / (route.length - 1)).toFixed(2)}s`;

const sparkles = [[30, 40], [150, 24], [250, 108], [336, 108], [24, 200], [96, 214], [344, 224], [180, 190]];
const confetti = ["#ffd23f", "#22d3ee", "#f472b6", "#4ade80", "#fb923c", "#a855f7", "#ffd23f", "#22d3ee", "#f472b6", "#4ade80"];

export function Intro() {
  const goal = route[route.length - 1];
  return (
    <div className="intro" role="dialog" aria-modal="true" aria-label="Your journey begins">
      <FairBadge />
      <svg viewBox="0 0 360 440" className="w-full max-w-xl flex-1" aria-hidden="true">
        {sparkles.map(([x, y], i) => (
          <path key={i} className="intro-sparkle" style={{ animationDelay: `${i * 0.23}s` }} d={`M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z`} fill="#fde047" />
        ))}

        {/* Roadmap: a faint trail, the road drawing over it, and a spark at its tip. */}
        <path className="intro-trail" d={road} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" />
        <path className="intro-road" pathLength={1} d={road} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
        <path className="intro-spark" pathLength={1} d={road} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        {fields.map((field, i) => {
          const [x, y] = route[i + 1];
          const at = { animationDelay: reached(i + 1) };
          return (
            <g key={field.slug} data-theme={field.slug}>
              <circle className="intro-ring" style={at} cx={x} cy={y} r={21} fill="none" stroke="var(--spark)" strokeWidth={3} />
              <g className="intro-stop" style={at}>
                <circle cx={x} cy={y} r={21} fill="#fff" stroke="var(--spark)" strokeWidth={5} />
                <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={22}>{icons[field.slug] ?? "⭐"}</text>
              </g>
            </g>
          );
        })}
        <g className="intro-stop" style={{ animationDelay: reached(route.length - 1) }}>
          <text x={goal[0]} y={goal[1]} textAnchor="middle" dominantBaseline="central" fontSize={44}>🏆</text>
        </g>
        {confetti.map((colour, i) => {
          const angle = (i / confetti.length) * 2 * Math.PI;
          const style = { "--dx": `${Math.round(Math.cos(angle) * 52)}px`, "--dy": `${Math.round(Math.sin(angle) * 52)}px` } as CSSProperties;
          return <rect key={i} className="intro-confetti" style={style} x={goal[0] - 4} y={goal[1] - 4} width={8} height={8} rx={2} fill={colour} />;
        })}

        <g transform="translate(0 200)">
        {/* Student */}
        <g>
          <path d="M30 236C30 190 42 170 68 170s38 20 38 66Z" fill="#0f766e" {...ink} />
          <circle cx={68} cy={136} r={34} fill="#f6c9a0" {...ink} />
          <path d="M34 134C28 92 104 86 104 130 90 116 76 118 66 108 58 122 46 126 34 134Z" fill="#1f2937" {...ink} />
          <circle cx={57} cy={140} r={4.5} fill="#111827" />
          <circle cx={81} cy={140} r={4.5} fill="#111827" />
          <path className="intro-confused" d="M56 158q6-6 12 0t12 0" fill="none" {...ink} />
          <path className="intro-happy" d="M55 153q14 16 28 0" fill="none" {...ink} />
        </g>
        <g className="intro-doubt font-comic" fill="#fff" fontSize={34}>
          <text x={18} y={92}>?</text>
          <text x={62} y={68}>?</text>
          <text x={108} y={98}>?</text>
        </g>

        {/* Mentor: slides in from the side, holding a lantern. */}
        <g className="intro-mentor">
          <path d="M262 236C262 182 276 160 304 160s42 22 42 76Z" fill="#6d28d9" {...ink} />
          <circle cx={304} cy={124} r={34} fill="#d9a074" {...ink} />
          <path d="M270 120C266 76 344 76 338 122 326 104 292 100 270 120Z" fill="#e2e8f0" {...ink} />
          <circle cx={292} cy={126} r={9} fill="none" {...ink} />
          <circle cx={318} cy={126} r={9} fill="none" {...ink} />
          <path d="M301 126h8M292 143q12 10 24 0" fill="none" {...ink} />
          <path d="M270 192 244 176" fill="none" stroke="#d9a074" strokeWidth={10} strokeLinecap="round" />
          <circle cx={240} cy={186} r={11} fill="#fde047" {...ink} />
        </g>
        </g>
      </svg>
      <p className="intro-words font-comic text-4xl tracking-wide sm:text-6xl">Let&apos;s explore!</p>
      <button type="button" data-intro-skip autoFocus className="min-h-11 min-w-24 cursor-pointer rounded-full border-[3px] border-ink bg-card px-5 font-bold text-ink">
        Skip
      </button>
    </div>
  );
}
