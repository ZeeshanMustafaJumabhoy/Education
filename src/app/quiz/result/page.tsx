import type { Metadata } from "next";
import { QuizResult } from "@/components/quiz-result";
import { PageHeading } from "@/components/ui";
import { quiz } from "@/content/quiz";
import { fields } from "@/lib/content";

export const metadata: Metadata = { title: "Your matches" };

export default function Result() {
  const journeys = fields.flatMap((field) =>
    field.subFields.map(({ slug, name, summary, tags }) => ({
      id: slug,
      name,
      summary,
      tags,
      field: field.slug,
      fieldName: field.name,
    })),
  );

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeading title="Your matches">Three paths worth a closer look.</PageHeading>
      <QuizResult questions={quiz} journeys={journeys} />
    </div>
  );
}
