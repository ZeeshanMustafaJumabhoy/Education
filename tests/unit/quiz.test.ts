import { describe, expect, it } from "vitest";
import { challenges } from "../../src/content/challenges";
import { quiz } from "../../src/content/quiz";
import { fields, getSubField } from "../../src/lib/content";
import { isComplete, rank } from "../../src/lib/score";
import { tagList } from "../../src/lib/tags";

const candidates = fields.flatMap((field) => field.subFields.map((sub) => ({ id: sub.slug, tags: sub.tags })));
const all = (choice: number) => quiz.map(() => choice);

describe("quiz content", () => {
  it("offers every interest equally often", () => {
    const used = quiz.flatMap((q) => q.options.flatMap((o) => o.tags));
    for (const tag of tagList) expect(used.filter((t) => t === tag).length, tag).toBe(6);
  });

  it("has a challenge for every Computer Science sub-field only where it exists", () => {
    for (const slug of Object.keys(challenges)) expect(getSubField("computer-science", slug)).toBeDefined();
    expect(Object.keys(challenges)).toHaveLength(4);
  });
});

describe("scoring", () => {
  it("returns three matches with reasons, the same every time", () => {
    const first = rank(all(0), quiz, candidates);
    expect(first).toHaveLength(3);
    for (const match of first) expect(match.reasons.length).toBeGreaterThan(0);
    expect(rank(all(0), quiz, candidates)).toEqual(first);
  });

  it("keeps content order on a tie", () => {
    const tied = [
      { id: "b", tags: ["logic"] as const },
      { id: "a", tags: ["logic"] as const },
    ];
    expect(rank(all(0), quiz, tied).map((m) => m.id)).toEqual(["b", "a"]);
  });

  it("works when the same option is picked every time", () => {
    for (const choice of [0, 1, 2, 3]) expect(rank(all(choice), quiz, candidates)).toHaveLength(3);
  });

  it("lets every sub-field reach the top three", () => {
    for (const target of candidates) {
      const answers = quiz.map((q) => {
        const hits = q.options.map((o) => o.tags.filter((t) => target.tags.includes(t)).length);
        return hits.indexOf(Math.max(...hits));
      });
      expect(rank(answers, quiz, candidates).map((m) => m.id), target.id).toContain(target.id);
    }
  });

  it("rejects partial or tampered answers", () => {
    expect(isComplete(all(1), quiz)).toBe(true);
    for (const bad of [null, "x", [], all(4), all(-1), all(0.5), all(0).slice(1)]) expect(isComplete(bad, quiz)).toBe(false);
  });
});
