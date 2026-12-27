"use client";

import { save, useStored } from "@/lib/storage";

const options = [
  { value: "yes", label: "Yes, I liked it", reply: "Nice! Explore this path further." },
  { value: "unsure", label: "Not sure", reply: "That is fine. Try another task and compare." },
  { value: "no", label: "Not for me", reply: "Good to know. Ruling things out helps too." },
];

export function Enjoyed({ id }: { id: string }) {
  const key = `enjoyed:${id}`;
  const choice = useStored(key);
  const reply = options.find((option) => option.value === choice)?.reply;

  return (
    <fieldset className="mt-5">
      <legend className="font-bold">Did you enjoy it?</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={choice === option.value}
            onClick={() => save(key, option.value)}
            className="min-h-11 cursor-pointer rounded-full border-2 border-ink px-4 font-semibold transition-transform hover:-translate-y-0.5 aria-pressed:bg-pop"
          >
            {option.label}
          </button>
        ))}
        {reply && (
          <button type="button" onClick={() => save(key, null)} className="min-h-11 cursor-pointer px-3 underline">
            Clear
          </button>
        )}
      </div>
      <p role="status" className="mt-2 font-semibold text-accent">{reply}</p>
      <p className="mt-1 text-sm text-muted">Your answer stays on this device only.</p>
    </fieldset>
  );
}
