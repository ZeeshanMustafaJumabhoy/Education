"use client";

import { useEffect, useState } from "react";
import { isExactly, recognises, runProgram, shuffled, type Command, type Mission, type Pet } from "@/lib/games";
import { button } from "./ui";

type Of<K extends Mission["kind"]> = Extract<Mission, { kind: K }>;
type Props<K extends Mission["kind"]> = { mission: Of<K>; solved: boolean; onSolve: () => void };

const tile = "min-h-12 w-full cursor-pointer rounded-xl border-2 border-ink bg-white px-4 py-2 text-left font-semibold disabled:cursor-default";

export function Screen({ screen }: { screen: NonNullable<Mission["screen"]> }) {
  return (
    <div className="mt-4 space-y-3">
      {screen.terminal && (
        // Focusable so keyboard users can scroll long lines on small screens.
        <pre tabIndex={0} aria-label="Computer screen" className="overflow-x-auto rounded-xl border-[3px] border-ink bg-(--night) p-4 font-mono text-sm leading-7 text-green-300">
          {screen.terminal.join("\n")}
        </pre>
      )}
      {screen.chat?.map((line) => (
        <p key={line.says} className="pop max-w-md rounded-2xl rounded-bl-none border-2 border-ink bg-white p-3">
          <strong className="block text-accent">{line.who}</strong>
          {line.says}
        </p>
      ))}
      {screen.notes && (
        <ul className="list-disc rounded-xl border-2 border-ink bg-warning-bg p-3 pl-8 text-warning-text">
          {screen.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
      {screen.chart && (
        <figure className="rounded-xl border-2 border-ink bg-white p-4">
          <figcaption className="font-bold">{screen.chart.title}</figcaption>
          <div className="mt-3 flex h-48 items-end justify-center gap-6 border-b-2 border-ink">
            {screen.chart.bars.map((bar) => {
              const top = Math.max(...screen.chart!.bars.map((b) => b.value));
              const height = ((bar.value - screen.chart!.from) / (top - screen.chart!.from)) * 80;
              return (
                <div key={bar.label} className="flex h-full w-20 flex-col items-center justify-end">
                  <span className="font-bold">{bar.value}</span>
                  <span className="w-full rounded-t-lg border-2 border-ink bg-accent" style={{ height: `${height}%` }} />
                </div>
              );
            })}
          </div>
          <div className="mt-1 flex justify-center gap-6 text-center text-sm">
            {screen.chart.bars.map((bar) => (
              <span key={bar.label} className="w-20">{bar.label}</span>
            ))}
          </div>
        </figure>
      )}
    </div>
  );
}

function Pick({ mission, solved, onSolve }: Props<"pick">) {
  const [picked, setPicked] = useState<number | null>(null);
  const choice = picked === null ? null : mission.options[picked];
  return (
    <>
      <ul className="stagger mt-4 grid gap-3">
        {mission.options.map((option, i) => (
          <li key={option.label}>
            <button
              type="button"
              disabled={solved}
              aria-pressed={picked === i}
              onClick={() => {
                setPicked(i);
                if (option.correct) onSolve();
              }}
              className={`${tile} ${picked === i ? (option.correct ? "bg-green-100!" : "bg-red-100!") : ""}`}
            >
              {option.label}
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-3 font-semibold">
        {choice && `${choice.correct ? "Yes!" : "Not quite, try again."} ${choice.reply}`}
      </p>
    </>
  );
}

function Collect({ mission, solved, onSolve }: Props<"collect">) {
  const [chosen, setChosen] = useState<ReadonlySet<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const right = isExactly(mission.items, chosen);

  const toggle = (i: number) => {
    const next = new Set(chosen);
    if (!next.delete(i)) next.add(i);
    setChosen(next);
    setChecked(false);
  };

  return (
    <>
      <ul className="stagger mt-4 grid gap-3">
        {mission.items.map((item, i) => (
          <li key={item.label}>
            <label className={`${tile} flex items-center gap-3 has-checked:bg-pop`}>
              <input type="checkbox" checked={chosen.has(i)} disabled={solved} onChange={() => toggle(i)} className="size-5 shrink-0 accent-ink" />
              {item.label}
            </label>
            {solved && <p className="mt-1 text-sm text-muted">{item.why}</p>}
          </li>
        ))}
      </ul>
      {!solved && (
        <button
          type="button"
          disabled={!chosen.size}
          onClick={() => {
            setChecked(true);
            if (right) onSolve();
          }}
          className={`${button} mt-4`}
        >
          Check
        </button>
      )}
      <p role="status" className="mt-3 font-semibold">
        {checked && !solved && "Not yet. One or more ticks are wrong or missing. Try again."}
        {solved && "Yes! You chose exactly the right ones."}
      </p>
    </>
  );
}

function Match({ mission, solved, onSolve }: Props<"match">) {
  const [answers, setAnswers] = useState<(number | null)[]>(mission.rows.map(() => null));
  const [checked, setChecked] = useState(false);

  return (
    <>
      <div className="stagger mt-4 grid gap-3">
        {mission.rows.map((row, r) => (
          <fieldset key={row.label} className="rounded-xl border-2 border-ink bg-white p-3">
            <legend className="sr-only">{row.label}</legend>
            <p aria-hidden="true" className="font-bold">{row.label}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {mission.choices.map((choice, c) => (
                <label key={choice} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-ink px-3 has-checked:bg-pop">
                  <input
                    type="radio"
                    name={`${mission.title}-${r}`}
                    checked={answers[r] === c}
                    disabled={solved}
                    onChange={() => {
                      setAnswers(answers.map((a, i) => (i === r ? c : a)));
                      setChecked(false);
                    }}
                    className="size-4 accent-ink"
                  />
                  {choice}
                </label>
              ))}
            </div>
            {(checked || solved) && (
              <p className="mt-2 text-sm font-semibold">{answers[r] === row.answer ? `Right. ${row.why}` : "Think again about this one."}</p>
            )}
          </fieldset>
        ))}
      </div>
      {!solved && (
        <button
          type="button"
          disabled={answers.includes(null)}
          onClick={() => {
            setChecked(true);
            if (mission.rows.every((row, r) => answers[r] === row.answer)) onSolve();
          }}
          className={`${button} mt-4`}
        >
          Check
        </button>
      )}
    </>
  );
}

function Order({ mission, solved, onSolve }: Props<"order">) {
  const [picked, setPicked] = useState<string[]>([]);
  const wrong = picked.length === mission.steps.length && !solved;

  const add = (step: string) => {
    const next = [...picked, step];
    setPicked(next);
    if (next.length === mission.steps.length && next.every((s, i) => s === mission.steps[i])) onSolve();
  };

  return (
    <>
      <ul className="stagger mt-4 grid gap-3">
        {shuffled(mission.steps).map((step) => {
          const place = picked.indexOf(step) + 1;
          return (
            <li key={step}>
              <button type="button" disabled={solved || place > 0} onClick={() => add(step)} className={`${tile} flex items-center gap-3 ${place ? "bg-pop!" : ""}`}>
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white">
                  {place || "?"}
                </span>
                {step}
              </button>
            </li>
          );
        })}
      </ul>
      {!solved && picked.length > 0 && (
        <button type="button" onClick={() => setPicked([])} className={`${button} mt-4`}>
          Clear order
        </button>
      )}
      <p role="status" className="mt-3 font-semibold">
        {wrong && "Not this order. Clear it and try again."}
        {solved && "Yes! That order works."}
      </p>
    </>
  );
}

const coats = { white: "#ffffff", black: "#374151", orange: "#fb923c" };

function PetPicture({ animal, colour }: Pet) {
  return (
    <svg viewBox="0 0 64 64" className="size-16" stroke="#111827" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path
        fill={coats[colour]}
        d={animal === "cat" ? "M12 30V8l14 10h12L52 8v22a20 20 0 0 1-40 0z" : "M18 14h28a16 16 0 0 1 4 12v8a18 18 0 0 1-36 0v-8a16 16 0 0 1 4-12zM18 14 6 20v18l8-4M46 14l12 6v18l-8-4"}
      />
      <g fill={colour === "black" ? "#fff" : "#111827"} stroke="none">
        <circle cx="25" cy="30" r="3" />
        <circle cx="39" cy="30" r="3" />
        <path d="M28 40h8l-4 5z" />
      </g>
    </svg>
  );
}

const petName = (pet: Pet) => `${pet.colour} ${pet.animal}`;

function Train({ mission, solved, onSolve }: Props<"train">) {
  const [chosen, setChosen] = useState<ReadonlySet<number>>(new Set());
  const [result, setResult] = useState<boolean[] | null>(null);

  const toggle = (i: number) => {
    const next = new Set(chosen);
    if (!next.delete(i)) next.add(i);
    setChosen(next);
    setResult(null);
  };
  const run = () => {
    const practised = mission.photos.filter((_, i) => chosen.has(i));
    const outcome = mission.tests.map((test) => recognises(practised, test));
    setResult(outcome);
    if (outcome.every(Boolean)) onSolve();
  };

  return (
    <>
      <ul className="stagger mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {mission.photos.map((photo, i) => (
          <li key={petName(photo)}>
            <button type="button" aria-pressed={chosen.has(i)} disabled={solved} onClick={() => toggle(i)} className="flex w-full cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-ink bg-white p-3 font-semibold aria-pressed:bg-pop aria-pressed:shadow-comic disabled:cursor-default">
              <PetPicture {...photo} />
              {petName(photo)}
            </button>
          </li>
        ))}
      </ul>
      {!solved && (
        <button type="button" disabled={!chosen.size} onClick={run} className={`${button} mt-4`}>
          Train and test
        </button>
      )}
      <div role="status">
        {result && (
          <>
            <ul className="stagger mt-4 grid grid-cols-3 gap-3">
              {mission.tests.map((test, i) => (
                <li key={petName(test)} className={`flex flex-col items-center rounded-xl border-2 border-ink p-2 text-center text-sm ${result[i] ? "bg-green-100" : "bg-red-100"}`}>
                  <PetPicture {...test} />
                  New {petName(test)}
                  <strong>{result[i] ? "Robot knows it" : "Robot is lost"}</strong>
                </li>
              ))}
            </ul>
            {!result.every(Boolean) && <p className="mt-2 font-semibold">Your robot never practised something like this. Change the photos and try again.</p>}
          </>
        )}
      </div>
    </>
  );
}

const commandLabel: Record<Command, string> = { forward: "Forward", left: "Turn left", right: "Turn right" };
const directions = ["up", "right", "down", "left"];

function Program({ mission, solved, onSolve }: Props<"program">) {
  const [program, setProgram] = useState<Command[]>(mission.preset);
  const [run, setRun] = useState<ReturnType<typeof runProgram> | null>(null);
  const [step, setStep] = useState(0);
  const running = run !== null && step < run.path.length - 1;

  useEffect(() => {
    if (!run || step >= run.path.length - 1) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStep(still ? run.path.length - 1 : step + 1), still ? 0 : 280);
    return () => clearTimeout(timer);
  }, [run, step]);

  const finished = run !== null && !running;
  useEffect(() => {
    if (finished && run.reached && !solved) onSolve();
  }, [finished, run, solved, onSolve]);

  const robot = run ? run.path[step] : { x: mission.start[0], y: mission.start[1], facing: mission.facing };
  const edit = (next: Command[]) => {
    setProgram(next);
    setRun(null);
    setStep(0);
  };
  const cells = Array.from({ length: mission.size * mission.size }, (_, i) => [i % mission.size, Math.floor(i / mission.size)]);

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <div
        role="img"
        aria-label={`Grid ${mission.size} by ${mission.size}. Robot at column ${robot.x + 1}, row ${robot.y + 1}, facing ${directions[robot.facing]}. Star at column ${mission.goal[0] + 1}, row ${mission.goal[1] + 1}.${mission.walls.map(([x, y]) => ` Wall at column ${x + 1}, row ${y + 1}.`).join("")}`}
        className="grid max-w-xs gap-1 self-start rounded-xl border-[3px] border-ink bg-(--night) p-2"
        style={{ gridTemplateColumns: `repeat(${mission.size}, 1fr)` }}
      >
        {cells.map(([x, y]) => {
          const wall = mission.walls.some(([wx, wy]) => wx === x && wy === y);
          const here = robot.x === x && robot.y === y;
          return (
            <span key={`${x}-${y}`} className={`flex aspect-square items-center justify-center rounded-md text-2xl ${wall ? "bg-stone-500" : "bg-white"}`}>
              {here ? (
                <span className="inline-block text-accent transition-transform" style={{ rotate: `${robot.facing * 90}deg` }}>▲</span>
              ) : x === mission.goal[0] && y === mission.goal[1] ? (
                "★"
              ) : wall ? (
                "▦"
              ) : null}
            </span>
          );
        })}
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(commandLabel) as Command[]).map((command) => (
            <button key={command} type="button" disabled={solved || running || program.length >= 12} onClick={() => edit([...program, command])} className="min-h-11 cursor-pointer rounded-xl border-2 border-ink bg-pop px-3 font-bold disabled:opacity-60">
              + {commandLabel[command]}
            </button>
          ))}
        </div>
        <p className="mt-3 font-bold">Your program {program.length > 0 && "(tap a step to remove it)"}</p>
        <ol className="mt-1 flex min-h-12 flex-wrap gap-2">
          {program.map((command, i) => (
            <li key={i}>
              <button type="button" disabled={solved || running} onClick={() => edit(program.filter((_, p) => p !== i))} aria-label={`Remove step ${i + 1}: ${commandLabel[command]}`} className="min-h-11 cursor-pointer rounded-xl border-2 border-ink bg-white px-3">
                {i + 1}. {commandLabel[command]}
              </button>
            </li>
          ))}
        </ol>
        {!solved && (
          <button
            type="button"
            disabled={!program.length || running}
            onClick={() => {
              setStep(0);
              setRun(runProgram(mission, program));
            }}
            className={`${button} mt-3`}
          >
            Run
          </button>
        )}
        <p role="status" className="mt-2 font-semibold">
          {finished && (run.reached ? "Yes! The robot reached the star." : run.crashed ? "Bump! The robot hit a wall or the edge. Change your program and run again." : "The robot stopped before the star. Change your program and run again.")}
        </p>
      </div>
    </div>
  );
}

export function MissionBoard({ mission, solved, onSolve }: { mission: Mission; solved: boolean; onSolve: () => void }) {
  const shared = { solved, onSolve };
  switch (mission.kind) {
    case "pick":
      return <Pick mission={mission} {...shared} />;
    case "collect":
      return <Collect mission={mission} {...shared} />;
    case "match":
      return <Match mission={mission} {...shared} />;
    case "order":
      return <Order mission={mission} {...shared} />;
    case "train":
      return <Train mission={mission} {...shared} />;
    case "program":
      return <Program mission={mission} {...shared} />;
  }
}

/** All the words a student reads in a mission, for word help. */
export function missionText(mission: Mission): string {
  return JSON.stringify(mission, (key, value) => (key === "kind" ? undefined : value));
}
