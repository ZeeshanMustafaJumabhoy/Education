import type { Metadata } from "next";
import { QuizPlayer } from "@/components/quiz-player";
import { PageHeading } from "@/components/ui";
import { quiz } from "@/content/quiz";

export const metadata: Metadata = { title: "Quiz" };

export default function Quiz() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeading title="Find your hero path">
        12 quick questions. There are no wrong answers, and nothing leaves your device.
      </PageHeading>
      <QuizPlayer questions={quiz} />
    </div>
  );
}
