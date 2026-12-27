"use client";

import { useState, type ReactNode } from "react";
import { wordsIn, type Picture } from "@/content/glossary";

const chip = "min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 font-semibold aria-expanded:bg-pop";

const drawings: Record<Picture, ReactNode> = {
  network: <path d="M32 14v16M32 30 14 48M32 30l18 18M24 6h16v10H24zM6 46h16v12H6zM42 46h16v12H42z" />,
  address: <path d="M8 30 32 10l24 20M14 26v30h36V26M24 36h16M24 44h16M29 32l-3 16M39 32l-3 16" />,
  router: <path d="M8 38h48v18H8zM18 38V22M46 38V22M24 24q8-8 16 0M20 17q12-12 24 0M16 47h4M26 47h4" />,
  log: <path d="M14 8h36v48H14zM22 20h20M22 30h20M22 40h12" />,
  key: <path d="M22 44a12 12 0 1 1 0-.1M31 35 56 10M46 20l8 8M40 26l6 6" />,
  hook: <path d="M40 6v34a12 12 0 0 1-24 0v-6l8 8M34 12h12" />,
  robot: <path d="M14 20h36v34H14zM32 20V8M28 8h8M24 32h4M36 32h4M24 44h16M8 30v12M56 30v12" />,
  scale: <path d="M32 8v48M18 56h28M10 16h44M10 16 4 34h12zM54 16l-6 18h12z" />,
  blocks: <path d="M8 8h48v14H8zM8 26h48v14H8zM8 44h48v14H8zM16 15h16M16 33h24M16 51h12" />,
  bug: <path d="M22 26a10 14 0 0 1 20 0v14a10 14 0 0 1-20 0zM26 16l-6-8M38 16l6-8M22 30H8M22 42 10 52M42 30h14M42 42l12 10M22 32h20" />,
  chart: <path d="M8 8v48h48M16 56V36h8v20M30 56V22h8v34M44 56V30h8v26" />,
  clue: <path d="M26 44a18 18 0 1 1 0-.1M39 39l18 18M18 22q4-6 10-5" />,
  paper: <path d="M14 6h28l10 10v42H14zM42 6v10h10M22 26h20M22 34h20M22 46q6-8 10 0t10 0" />,
  health: <path d="M24 8h16v16h16v16H40v16H24V40H8V24h16z" />,
  heart: <path d="M32 54C4 36 8 12 22 12q8 0 10 10 2-10 10-10c14 0 18 24-10 42z" />,
  coin: <path d="M32 56a24 24 0 1 1 0-48 24 24 0 0 1 0 48M40 22H28a5 5 0 0 0 0 10h8a5 5 0 0 1 0 10H24M32 16v32" />,
};

function Drawing({ name }: { name: Picture }) {
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {drawings[name]}
    </svg>
  );
}

/** Chips for every hard word in `text`. Tapping one explains it. */
export function WordHelp({ text }: { text: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const words = wordsIn(text);
  if (!words.length) return null;
  const word = words.find((w) => w.term === open);

  return (
    <div className="mt-4 border-t-2 border-dashed border-ink/30 pt-3">
      <p className="text-sm font-bold text-muted">Hard word? Tap it.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {words.map((w) => (
          <button key={w.term} type="button" aria-expanded={open === w.term} onClick={() => setOpen(open === w.term ? null : w.term)} className={chip}>
            {w.term}
          </button>
        ))}
      </div>
      {word && (
        <div key={word.term} role="status" className="pop mt-3 flex items-start gap-4 rounded-xl border-2 border-ink bg-white p-4">
          <Drawing name={word.picture} />
          <div>
            <p>
              <strong>{word.term}:</strong> {word.plain}
            </p>
            <p className="mt-1 text-muted">Example: {word.example}</p>
            <a href={word.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline">
              Learn more (opens another website)
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/** A nudge first, the answer only on the second tap. */
export function Hint({ nudge, answer }: { nudge: string; answer?: string }) {
  const [level, setLevel] = useState(0);
  return (
    <div className="mt-3">
      {level === 0 && (
        <button type="button" onClick={() => setLevel(1)} className={chip}>
          Hint
        </button>
      )}
      <div role="status">
        {level > 0 && <p className="rounded-xl bg-warning-bg p-3 text-warning-text">{nudge}</p>}
        {level > 1 && <p className="mt-2 rounded-xl bg-warning-bg p-3 font-bold text-warning-text">{answer}</p>}
      </div>
      {level === 1 && answer && (
        <button type="button" onClick={() => setLevel(2)} className={`${chip} mt-2`}>
          Show the answer
        </button>
      )}
    </div>
  );
}
