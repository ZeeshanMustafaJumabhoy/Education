import type { Question } from "./schema";
import type { Tag } from "./tags";

export type Candidate = { id: string; tags: readonly Tag[] };
export type Match<C extends Candidate> = C & { score: number; reasons: Tag[] };

/** Answers are option indexes, one per question. Returns false for partial or tampered data. */
export function isComplete(answers: unknown, questions: Question[]): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === questions.length &&
    questions.every((question, i) => Number.isInteger(answers[i]) && answers[i] >= 0 && answers[i] < question.options.length)
  );
}

/** Deterministic: ties keep the order of `candidates`. */
export function rank<C extends Candidate>(answers: number[], questions: Question[], candidates: C[], limit = 3): Match<C>[] {
  const points = new Map<Tag, number>();
  answers.forEach((choice, i) => {
    for (const tag of questions[i]?.options[choice]?.tags ?? []) points.set(tag, (points.get(tag) ?? 0) + 1);
  });
  const of = (tag: Tag) => points.get(tag) ?? 0;

  return candidates
    .map((candidate) => ({
      ...candidate,
      score: candidate.tags.reduce((sum, tag) => sum + of(tag), 0) / candidate.tags.length,
      reasons: candidate.tags.filter((tag) => of(tag) > 0).sort((a, b) => of(b) - of(a)).slice(0, 3),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
