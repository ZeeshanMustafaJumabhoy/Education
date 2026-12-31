import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The forum mentors students to explore new fields, so the site speaks of journeys.
const files = readdirSync("src", { recursive: true, encoding: "utf8" })
  .filter((name) => /\.(tsx?|css)$/.test(name))
  .map((name) => join("src", name))
  .concat("README.md");

describe("wording", () => {
  it('never says "career" in the code, content or file names', () => {
    const found = files.flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        // Spec file names in the README are historical.
        .map((line, i) => ({ text: line.replace(/`[\w-]+\.md`/g, ""), at: `${file}:${i + 1}` }))
        .filter(({ text }) => /career/i.test(text))
        .map(({ at }) => at),
    );
    expect(files.filter((file) => /career/i.test(file)).concat(found)).toEqual([]);
  });
});
