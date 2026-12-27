import type { Metadata } from "next";
import { Breadcrumbs, BulletList, PageHeading, Section } from "@/components/ui";

export const metadata: Metadata = { title: "For parents" };

const sections = [
  { title: "Explore together", items: ["Pick one field and read a page side by side.", "Try the small task with your child.", "Ask what was fun and what was boring."] },
  { title: "Questions that help", items: ["What did you lose track of time doing?", "Which hard parts could you live with?", "Who do we know who does this work?"] },
  { title: "Try to avoid", items: ["Deciding the field for them.", "Comparing them with cousins or classmates.", "Treating a quiz result as final."] },
  { title: "Next steps", items: ["Arrange a talk with someone in the field.", "Visit a university open day.", "Check entry rules, fees and scholarships early."] },
];

export default function Parents() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "For parents" }]} />
      <PageHeading title="For parents">Your support matters more than any quiz. Help your child look before they leap.</PageHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <Section key={section.title} title={section.title}>
            <BulletList items={section.items} />
          </Section>
        ))}
      </div>
    </>
  );
}
