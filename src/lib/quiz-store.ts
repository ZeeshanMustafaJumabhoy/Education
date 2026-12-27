"use client";

import { useStored } from "./storage";

export const ANSWERS_KEY = "quiz:answers";

/** `undefined` while loading; otherwise the saved answers (null for unanswered). */
export function useAnswers(total: number): (number | null)[] | undefined {
  const raw = useStored(ANSWERS_KEY);
  if (raw === undefined) return undefined;
  let saved: unknown = [];
  try {
    saved = JSON.parse(raw ?? "[]");
  } catch {
    // Damaged data: start again.
  }
  const list = Array.isArray(saved) ? saved : [];
  return Array.from({ length: total }, (_, i) =>
    Number.isInteger(list[i]) && list[i] >= 0 && list[i] < 4 ? (list[i] as number) : null,
  );
}
