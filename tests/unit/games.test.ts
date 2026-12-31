import { describe, expect, it } from "vitest";
import { games, gamesFor } from "../../src/content/games";
import { glossary, wordsIn } from "../../src/content/glossary";
import { fields } from "../../src/lib/content";
import { recognises, runProgram, shuffled } from "../../src/lib/games";

const missions = games.flatMap((game) => game.missions.map((mission) => ({ game: game.slug, mission })));

describe("games", () => {
  it("gives every journey page exactly one game", () => {
    for (const field of fields) {
      for (const sub of field.subFields) expect(gamesFor(field.slug, sub.slug), sub.slug).toHaveLength(1);
    }
    const count = fields.flatMap((field) => field.subFields).length;
    expect(games).toHaveLength(count);
    expect(new Set(games.map((g) => g.slug)).size).toBe(count);
  });

  it("never shows ordering steps already solved", () => {
    for (const { mission } of missions) {
      if (mission.kind !== "order") continue;
      expect(new Set(mission.steps).size).toBe(mission.steps.length);
      expect(shuffled(mission.steps)).not.toEqual(mission.steps);
    }
  });

  it("can solve every mission", () => {
    for (const { mission } of missions) {
      if (mission.kind === "pick") expect(mission.options.filter((o) => o.correct)).toHaveLength(1);
      if (mission.kind === "collect") expect(mission.items.some((i) => i.correct)).toBe(true);
      if (mission.kind === "match") for (const row of mission.rows) expect(row.answer).toBeLessThan(mission.choices.length);
      if (mission.kind === "train") for (const test of mission.tests) expect(recognises(mission.photos, test)).toBe(true);
      if (mission.kind === "program") {
        expect(runProgram(mission, mission.solution)).toMatchObject({ reached: true, crashed: false });
        expect(runProgram(mission, mission.preset).reached).toBe(false);
      }
    }
  });

  it("stops the robot at a wall or edge", () => {
    const wall = missions.map((m) => m.mission).find((m) => m.kind === "program" && m.walls.length > 0);
    if (wall?.kind !== "program") throw new Error("no walled mission");
    expect(runProgram(wall, ["forward", "forward"])).toMatchObject({ crashed: true, reached: false });
    expect(runProgram(wall, ["left", "forward"])).toMatchObject({ crashed: true });
  });

  it("does not let narrow training pass", () => {
    const whiteCats = [{ animal: "cat", colour: "white" }] as const;
    expect(recognises([...whiteCats], { animal: "cat", colour: "black" })).toBe(false);
    expect(recognises([...whiteCats], { animal: "dog", colour: "white" })).toBe(false);
  });

  it("uses only documentation IP addresses", () => {
    const addresses = JSON.stringify(games).match(/\b\d{1,3}(\.\d{1,3}){3}\b/g) ?? [];
    expect(addresses.length).toBeGreaterThan(0);
    for (const address of addresses) expect(address).toMatch(/^192\.0\.2\./);
  });
});

describe("word help", () => {
  it("explains the hard words a student asked about", () => {
    const terms = wordsIn("Which gives a fair test of a model? Block the IP address.").map((w) => w.term);
    expect(terms).toEqual(["IP address", "Model", "Fair test"]);
  });

  it("matches whole words only", () => {
    expect(wordsIn("catalogue logic debugging because")).toEqual([]);
  });

  it("links only to https pages", () => {
    for (const word of glossary) expect(word.link).toMatch(/^https:\/\/(simple|en)\.wikipedia\.org\/wiki\//);
  });
});
