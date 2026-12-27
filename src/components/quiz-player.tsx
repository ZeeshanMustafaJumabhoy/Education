"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ANSWERS_KEY, useAnswers } from "@/lib/quiz-store";
import type { Question } from "@/lib/schema";
import { save } from "@/lib/storage";
import { Hint, WordHelp } from "./help";
import { button } from "./ui";

export function QuizPlayer({ questions }: { questions: Question[] }) {
  const router = useRouter();
  const answers = useAnswers(questions.length);
  const [position, setPosition] = useState<number | null>(null);

  if (!answers) return <p>Loading the quiz...</p>;

  const firstOpen = answers.indexOf(null);
  const index = position ?? (firstOpen === -1 ? 0 : firstOpen);
  const question = questions[index];
  const chosen = answers[index];
  const last = index === questions.length - 1;
  const answered = answers.filter((a) => a !== null).length;

  const choose = (choice: number) => {
    setPosition(index);
    save(ANSWERS_KEY, JSON.stringify(answers.map((a, i) => (i === index ? choice : a))));
  };

  return (
    <div>
      <div className="mb-2 flex justify-between font-bold">
        <span>Question {index + 1} of {questions.length}</span>
        <span>{answered} answered</span>
      </div>
      <progress
        aria-label="Quiz progress"
        max={questions.length}
        value={answered}
        className="h-4 w-full overflow-hidden rounded-full border-2 border-ink [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-white [&::-webkit-progress-value]:bg-accent [&::-webkit-progress-value]:transition-all"
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (chosen === null) return;
          if (last) router.push("/quiz/result");
          else setPosition(index + 1);
        }}
      >
        <fieldset key={question.id} className="panel pop mt-5 p-5">
          <legend className="sr-only">{question.text}</legend>
          <h2 aria-hidden="true" className="font-comic text-3xl tracking-wide text-primary">{question.text}</h2>
          <div className="stagger mt-4 grid gap-3 sm:grid-cols-2">
            {question.options.map((option, i) => (
              <label
                key={option.text}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 border-ink bg-white px-4 py-3 font-semibold transition-transform hover:-translate-y-0.5 has-checked:bg-pop has-checked:shadow-comic"
              >
                <input type="radio" name={question.id} checked={chosen === i} onChange={() => choose(i)} className="size-5 accent-ink" />
                {option.text}
              </label>
            ))}
          </div>
          <Hint nudge="There is no wrong answer. Imagine doing each one, and pick the one you would enjoy most." />
          <WordHelp text={[question.text, ...question.options.map((o) => o.text)].join(" ")} />
        </fieldset>
        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <button type="button" disabled={index === 0} onClick={() => setPosition(index - 1)} className={button}>Back</button>
          <button type="submit" disabled={chosen === null} className={`${button} bg-pop!`}>{last ? "See my matches" : "Next"}</button>
        </div>
      </form>
    </div>
  );
}
