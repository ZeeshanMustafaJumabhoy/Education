import { z } from "zod";
import { tagList } from "./tags";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lowercase words joined by hyphens");
const text = z.string().trim().min(1);
const list = z.array(text).min(1);

export const subFieldSchema = z.object({
  slug,
  name: text,
  summary: text,
  day: list,
  skills: list,
  likeIf: list,
  hardParts: list,
  studyPath: z.array(z.object({ stage: text, detail: text })).min(1),
  tryTask: z.object({ title: text, steps: list }),
  sources: z.array(z.object({ label: text, url: z.url({ protocol: /^https$/ }) })).min(1),
  tags: z.array(z.enum(tagList)).length(4),
  updatedOn: z.iso.date(),
  verified: z.boolean(),
});

export const fieldSchema = z.object({
  slug,
  name: text,
  summary: text,
  hero: z.object({ name: text, motto: text }),
  subFields: z.array(subFieldSchema).min(1),
});

export const catalogueSchema = z.array(fieldSchema).superRefine((fields, context) => {
  const unique = (values: string[], label: string) => {
    if (new Set(values).size !== values.length) {
      context.addIssue({ code: "custom", message: `duplicate ${label} slug` });
    }
  };
  unique(fields.map((f) => f.slug), "field");
  for (const field of fields) unique(field.subFields.map((s) => s.slug), `${field.slug} sub-field`);
});

export const quizSchema = z
  .array(
    z.object({
      id: slug,
      text,
      options: z.array(z.object({ text, tags: z.array(z.enum(tagList)).length(2) })).length(4),
    }),
  )
  .length(12);

export const challengeSchema = z.object({
  title: text,
  rounds: z
    .array(
      z
        .object({ question: text, choices: z.array(text).min(2), answer: z.int().min(0), why: text })
        .refine((round) => round.answer < round.choices.length, { message: "answer is out of range" }),
    )
    .min(3),
});

export type SubField = z.infer<typeof subFieldSchema>;
export type Field = z.infer<typeof fieldSchema>;
export type Question = z.infer<typeof quizSchema>[number];
export type Challenge = z.infer<typeof challengeSchema>;
