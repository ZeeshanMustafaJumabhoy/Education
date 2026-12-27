import type { Metadata } from "next";
import { Breadcrumbs, CardLink, PageHeading } from "@/components/ui";
import { gamesFor } from "@/content/games";
import { fields } from "@/lib/content";

export const metadata: Metadata = { title: "Games" };

export default function Games() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Games" }]} />
      <PageHeading title="Games">Try a job for five minutes. No marks, no timer, try as often as you like.</PageHeading>
      <nav aria-label="Jump to a field" className="mb-8">
        <ul className="flex flex-wrap gap-2">
          {fields.map((field) => (
            <li key={field.slug} data-theme={field.slug}>
              <a href={`#games-${field.slug}`} className="inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-card px-4 text-sm font-bold text-accent">
                {field.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {fields.map((field) => (
        <section key={field.slug} data-theme={field.slug} aria-labelledby={`games-${field.slug}`} className="mb-8">
          <h2 id={`games-${field.slug}`} className="mb-3 scroll-mt-4 font-comic text-4xl tracking-wide text-accent">{field.name}</h2>
          <ul className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gamesFor(field.slug).map((game) => (
              <li key={game.slug}>
                <CardLink href={`/games/${game.slug}`} title={game.title} text={game.tagline} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
