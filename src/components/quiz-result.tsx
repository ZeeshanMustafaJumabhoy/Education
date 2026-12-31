"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ANSWERS_KEY, useAnswers } from "@/lib/quiz-store";
import type { Question } from "@/lib/schema";
import { isComplete, rank, type Candidate } from "@/lib/score";
import { save } from "@/lib/storage";
import { tagLabels } from "@/lib/tags";
import { Greeting, MyHero } from "./greeting";
import { Hero } from "./hero";
import { button } from "./ui";

export type JourneyOption = Candidate & { name: string; summary: string; field: string; fieldName: string };

export function QuizResult({ questions, journeys }: { questions: Question[]; journeys: JourneyOption[] }) {
  const router = useRouter();
  const answers = useAnswers(questions.length);
  const complete = isComplete(answers, questions);

  useEffect(() => {
    if (answers && !complete) router.replace("/quiz");
  }, [answers, complete, router]);

  if (!complete) return <p>Loading your matches...</p>;

  return (
    <>
      <p className="mb-4 font-comic text-3xl tracking-wide text-primary [overflow-wrap:anywhere]">
        <MyHero className="w-28" />
        <Greeting />
      </p>
      <ol className="stagger grid gap-5">
        {rank(answers, questions, journeys).map((match, i) => (
          <li key={match.id} data-theme={match.field} className="panel flex flex-col items-center gap-4 p-5 sm:flex-row">
            <div className="banner w-32 shrink-0 rounded-xl border-[3px] border-ink">
              <Hero field={match.field} className="w-full" />
            </div>
            <div>
              <p className="text-sm font-bold text-muted">Match {i + 1} · {match.fieldName}</p>
              <h2 className="font-comic text-4xl tracking-wide text-accent">{match.name}</h2>
              <p className="mt-1">{match.summary}</p>
              <p className="mt-2 font-semibold">
                Why: you enjoy {new Intl.ListFormat("en").format(match.reasons.map((tag) => tagLabels[tag]))}.
              </p>
              <Link href={`/fields/${match.field}/${match.id}`} className={`${button} mt-3 bg-pop!`}>
                Explore {match.name}
              </Link>
            </div>
          </li>
        ))}
      </ol>
      <p className="panel mt-6 p-4">
        These are ideas to explore, not a verdict. Try the tasks, then talk to your family and teachers.
      </p>
      <button
        type="button"
        className={`${button} mt-6`}
        onClick={() => {
          save(ANSWERS_KEY, null);
          router.push("/quiz");
        }}
      >
        Take the quiz again
      </button>
    </>
  );
}
