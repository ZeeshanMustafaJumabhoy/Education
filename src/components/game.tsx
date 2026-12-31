"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import type { Game } from "@/lib/games";
import { save, useStored } from "@/lib/storage";
import { Enjoyed } from "./enjoyed";
import { Greeting, MyHero } from "./greeting";
import { Hint, WordHelp } from "./help";
import { MissionBoard, missionText, Screen } from "./missions";
import { button } from "./ui";

export function GamePlayer({ game }: { game: Game }) {
  const key = `game:${game.slug}`;
  const stored = useStored(key);
  const [solved, setSolved] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const total = game.missions.length;

  // Anything that is not a whole number in range starts the game again.
  const saved = Number(stored);
  const index = Number.isInteger(saved) && saved >= 0 && saved <= total ? saved : 0;
  const mission = game.missions[index];
  const onSolve = useCallback(() => setSolved(index), [index]);

  if (stored === undefined) return <p>Loading the game...</p>;

  const restart = () => {
    setSolved(null);
    setRound(round + 1);
    save(key, null);
  };

  if (!mission) {
    return (
      <section className="panel pop p-6 text-center">
        <h2 className="font-comic text-4xl tracking-wide text-accent">Game complete!</h2>
        <MyHero className="mx-auto w-32" />
        <p className="mt-2 text-xl font-bold [overflow-wrap:anywhere]">
          <Greeting />
        </p>
        <p className="mt-2 text-lg font-bold">You finished all {total} missions of {game.title}.</p>
        {game.links && (
          <div className="mt-3">
            <p className="font-bold">Want to learn more? (opens another website)</p>
            {game.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="flex min-h-11 items-center justify-center underline">
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="mx-auto max-w-md text-left">
          <Enjoyed id={`game/${game.slug}`} />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={restart} className={button}>Play again</button>
          <Link href={`/fields/${game.field}${game.subField ? `/${game.subField}` : ""}`} className={`${button} bg-pop!`}>
            Explore this journey
          </Link>
        </div>
      </section>
    );
  }

  const isSolved = solved === index;

  return (
    <div>
      <div className="mb-2 flex justify-between font-bold">
        <span>Mission {index + 1} of {total}</span>
        <button type="button" onClick={restart} className="min-h-11 cursor-pointer underline">Start over</button>
      </div>
      <progress
        aria-label="Game progress"
        max={total}
        value={index}
        className="h-4 w-full overflow-hidden rounded-full border-2 border-ink [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-white [&::-webkit-progress-value]:bg-accent"
      />
      <section key={`${round}-${index}`} className="panel pop mt-5 p-5" aria-labelledby="mission-title">
        <h2 id="mission-title" className="font-comic text-3xl tracking-wide text-accent">{mission.title}</h2>
        <p className="mt-2 text-lg">{mission.story}</p>
        {mission.screen && <Screen screen={mission.screen} />}
        <MissionBoard mission={mission} solved={isSolved} onSolve={onSolve} />
        <Hint nudge={mission.hint[0]} answer={mission.hint[1]} />
        <div role="status">
          {isSolved && (
            <span aria-hidden="true" className="burst mx-auto mt-4 flex size-28 items-center justify-center bg-pop font-comic text-3xl">
              {["WOW!", "BOOM!", "YES!", "SUPER!", "NICE!"][index % 5]}
            </span>
          )}
          {isSolved && <p className="pop mt-4 rounded-xl border-2 border-ink bg-green-100 p-3 text-lg font-bold">{mission.done}</p>}
        </div>
        {isSolved && (
          <button
            type="button"
            onClick={() => {
              setSolved(null);
              save(key, String(index + 1));
            }}
            className={`${button} mt-4 bg-pop!`}
          >
            {index + 1 === total ? "Finish game" : "Next mission"}
          </button>
        )}
        <WordHelp text={missionText(mission)} />
      </section>
    </div>
  );
}
