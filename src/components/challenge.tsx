"use client";

import { useState } from "react";
import type { Challenge } from "@/lib/schema";
import { button } from "./ui";

export function MiniChallenge({ challenge }: { challenge: Challenge }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const round = challenge.rounds[index];
  const total = challenge.rounds.length;

  const pick = (choice: number) => {
    setPicked(choice);
    if (choice === round.answer) setScore(score + 1);
  };
  const next = () => {
    setPicked(null);
    setIndex(index + 1);
  };
  const restart = () => {
    setPicked(null);
    setIndex(0);
    setScore(0);
  };

  return (
    <section className="panel reveal mt-6 p-5" aria-labelledby="challenge-title">
      <h2 id="challenge-title" className="font-comic text-3xl tracking-wide text-accent">
        Mini challenge: {challenge.title}
      </h2>
      {!round ? (
        <div className="pop mt-3">
          <p role="status" className="text-xl font-bold">
            You got {score} of {total}. {score === total ? "Sharp work!" : "Every miss teaches something."}
          </p>
          <button type="button" onClick={restart} className={`${button} mt-4 bg-pop!`}>Play again</button>
        </div>
      ) : (
        <div key={index} className="pop mt-3">
          <p className="text-sm font-semibold text-muted">Round {index + 1} of {total}</p>
          <p className="mt-1 text-lg font-bold">{round.question}</p>
          <ul className="mt-3 grid gap-2">
            {round.choices.map((choice, i) => {
              const state = picked === null ? "" : i === round.answer ? "bg-green-100" : i === picked ? "bg-red-100" : "";
              return (
                <li key={choice}>
                  <button
                    type="button"
                    disabled={picked !== null}
                    onClick={() => pick(i)}
                    className={`min-h-12 w-full cursor-pointer rounded-xl border-2 border-ink px-4 py-2 text-left disabled:cursor-default ${state}`}
                  >
                    {choice}
                    {picked !== null && i === round.answer && <strong> (correct)</strong>}
                    {picked === i && i !== round.answer && <strong> (your pick)</strong>}
                  </button>
                </li>
              );
            })}
          </ul>
          <p role="status" className="mt-3">{picked !== null && `${picked === round.answer ? "Yes!" : "Not quite."} ${round.why}`}</p>
          {picked !== null && (
            <button type="button" onClick={next} className={`${button} mt-3 bg-pop!`}>
              {index + 1 === total ? "See my score" : "Next round"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
