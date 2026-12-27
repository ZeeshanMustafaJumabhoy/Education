import { z } from "zod";

const text = z.string().trim().min(1);
const index = z.int().min(0);
const cell = z.tuple([index, index]);
const hint = z.tuple([text, text]); // a nudge, then the answer

const screen = z.object({
  terminal: z.array(text).optional(),
  chat: z.array(z.object({ who: text, says: text })).optional(),
  notes: z.array(text).optional(),
  chart: z.object({ title: text, from: z.number(), bars: z.array(z.object({ label: text, value: z.number() })).min(2) }).optional(),
});

const base = { title: text, story: text, hint, done: text, screen: screen.optional() };
const pet = z.object({ animal: z.enum(["cat", "dog"]), colour: z.enum(["white", "black", "orange"]) });
export const commands = ["forward", "left", "right"] as const;

export const missionSchema = z.discriminatedUnion("kind", [
  // Choose one answer.
  z.object({ ...base, kind: z.literal("pick"), options: z.array(z.object({ label: text, correct: z.boolean(), reply: text })).min(2) }),
  // Choose every right item, and no wrong one.
  z.object({ ...base, kind: z.literal("collect"), items: z.array(z.object({ label: text, correct: z.boolean(), why: text })).min(3) }),
  // Give each row one of the choices.
  z.object({ ...base, kind: z.literal("match"), choices: z.array(text).min(2), rows: z.array(z.object({ label: text, answer: index, why: text })).min(2) }),
  // Put the steps in order; written here in the right order.
  z.object({ ...base, kind: z.literal("order"), steps: z.array(text).min(3) }),
  // Choose training pictures, then test on new ones.
  z.object({ ...base, kind: z.literal("train"), photos: z.array(pet).min(4), tests: z.array(pet).min(2) }),
  // Build a list of commands that walks a robot to the star.
  z.object({
    ...base,
    kind: z.literal("program"),
    size: z.int().min(3).max(6),
    walls: z.array(cell),
    start: cell,
    facing: z.int().min(0).max(3),
    goal: cell,
    preset: z.array(z.enum(commands)),
    solution: z.array(z.enum(commands)).min(1),
  }),
]);

export const gameSchema = z.object({
  slug: z.string().regex(/^[a-z]+(-[a-z]+)*$/),
  field: z.enum(["computer-science", "law", "medical", "psychology", "education", "business", "accounts-finance", "engineering", "emerging", "media"]),
  subField: z.string().optional(),
  title: text,
  tagline: text,
  intro: text,
  note: text.optional(),
  links: z.array(z.object({ label: text, url: z.url({ protocol: /^https$/ }) })).optional(),
  missions: z.array(missionSchema).min(3).max(5),
});

export type Game = z.infer<typeof gameSchema>;
export type Mission = z.infer<typeof missionSchema>;
export type Pet = z.infer<typeof pet>;
export type Command = (typeof commands)[number];
type ProgramMission = Extract<Mission, { kind: "program" }>;

export const isExactly = (items: { correct: boolean }[], chosen: ReadonlySet<number>) =>
  items.every((item, i) => item.correct === chosen.has(i));

/** The pretend robot knows a new pet only if it practised on that animal and that colour. */
export function recognises(practised: Pet[], test: Pet) {
  return practised.some((p) => p.animal === test.animal) && practised.some((p) => p.colour === test.colour);
}

/** A fixed mixed-up order: alphabetical, or reversed if that would give the answer away. */
export function shuffled(steps: string[]) {
  const mixed = [...steps].sort((a, b) => a.localeCompare(b));
  return mixed.every((step, i) => step === steps[i]) ? mixed.reverse() : mixed;
}

const steps = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up, right, down, left

/** Walks the robot; stops at the first wall or edge. */
export function runProgram(mission: ProgramMission, program: Command[]) {
  let [x, y] = mission.start;
  let facing = mission.facing;
  const path = [{ x, y, facing }];
  for (const command of program) {
    if (command === "left") facing = (facing + 3) % 4;
    else if (command === "right") facing = (facing + 1) % 4;
    else {
      const nx = x + steps[facing][0];
      const ny = y + steps[facing][1];
      const blocked =
        nx < 0 || ny < 0 || nx >= mission.size || ny >= mission.size || mission.walls.some(([wx, wy]) => wx === nx && wy === ny);
      if (blocked) return { path, crashed: true, reached: false };
      [x, y] = [nx, ny];
    }
    path.push({ x, y, facing });
  }
  return { path, crashed: false, reached: x === mission.goal[0] && y === mission.goal[1] };
}
