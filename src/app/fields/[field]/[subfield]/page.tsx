import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clip } from "@/components/clip";
import { scenes } from "@/components/clips";
import { Enjoyed } from "@/components/enjoyed";
import { PlayCard } from "@/components/play-card";
import { Banner, Breadcrumbs, BulletList, Section } from "@/components/ui";
import { gamesFor } from "@/content/games";
import { fields, getField, getSubField } from "@/lib/content";

type Props = { params: Promise<{ field: string; subfield: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  fields.flatMap((field) => field.subFields.map((sub) => ({ field: field.slug, subfield: sub.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { field, subfield } = await params;
  return { title: getSubField(field, subfield)?.name };
}

export default async function SubFieldPage({ params }: Props) {
  const { field: fieldSlug, subfield } = await params;
  const field = getField(fieldSlug);
  const sub = getSubField(fieldSlug, subfield);
  if (!field || !sub) notFound();
  const scene = scenes[`${field.slug}/${sub.slug}`];

  return (
    <div data-theme={field.slug}>
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "Fields", href: "/fields" },
          { label: field.name, href: `/fields/${field.slug}` },
          { label: sub.name },
        ]}
      />
      <Banner title={sub.name} hero={field.slug} heroLabel={`${field.hero.name}, your ${field.name} guide`} motto={field.hero.motto}>
        <p>{sub.summary}</p>
      </Banner>
      {scene && (
        <Clip key={sub.slug} id={`${field.slug}/${sub.slug}`} title={sub.name} captions={scene.captions}>
          {scene.art}
        </Clip>
      )}
      {!sub.verified && (
        <p className="mb-6 rounded-xl bg-warning-bg p-4 text-warning-text">
          Draft, not yet verified by someone working in this field.
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <Section title="A day at work">
          <BulletList items={sub.day} />
        </Section>
        <Section title="Skills you will build">
          <BulletList items={sub.skills} />
        </Section>
        <Section title="You may like it if">
          <BulletList items={sub.likeIf} />
        </Section>
        <Section title="The hard parts">
          <BulletList items={sub.hardParts} />
        </Section>
        <Section title="How to get there">
          <ol className="space-y-3">
            {sub.studyPath.map((step) => (
              <li key={step.stage}>
                <strong className="block">{step.stage}</strong>
                {step.detail}
              </li>
            ))}
          </ol>
        </Section>
        <Section title={`Try it: ${sub.tryTask.title}`}>
          <ol className="list-decimal space-y-2 pl-5">
            {sub.tryTask.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Enjoyed key={`${field.slug}/${sub.slug}`} id={`${field.slug}/${sub.slug}`} />
        </Section>
      </div>
      {gamesFor(field.slug, sub.slug).map((game) => (
        <PlayCard key={game.slug} game={game} />
      ))}
      <footer className="mt-8 text-sm text-muted">
        <p>Last updated: {sub.updatedOn}. Read more (opens another website):</p>
        <ul>
          {sub.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noreferrer" className="inline-flex min-h-11 items-center underline">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
