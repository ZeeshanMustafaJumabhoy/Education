import Link from "next/link";
import type { ReactNode } from "react";
import { Hero } from "./hero";

export const button =
  "panel lift inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 px-6 py-2 font-bold disabled:cursor-not-allowed disabled:opacity-60";

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map((item, index) => (
          <li key={item.label} className="flex items-center gap-x-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-11 min-w-11 items-center underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-8 max-w-2xl">
      <h1 className="font-comic text-5xl tracking-wide text-primary sm:text-6xl">{title}</h1>
      {children && <p className="mt-3 text-lg text-muted">{children}</p>}
    </header>
  );
}

export function Banner({ title, hero, heroLabel, motto, children }: {
  title: string;
  hero: string;
  heroLabel: string;
  motto?: string;
  children?: ReactNode;
}) {
  return (
    <header className="banner panel mb-8 flex flex-col-reverse items-center gap-4 p-6 sm:flex-row sm:p-10" style={{ background: "var(--night)" }}>
      <span className="comet" aria-hidden="true" />
      <div className="flex-1">
        <h1 className="pop font-comic text-5xl tracking-wide [text-shadow:4px_4px_0_#000] sm:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-xl text-lg">{children}</div>}
      </div>
      <figure className="flex w-32 shrink-0 flex-col items-center sm:w-56">
        <Hero field={hero} label={heroLabel} className="w-full" />
        {motto && <figcaption className="rounded-xl border-[3px] border-ink bg-white px-3 py-1 text-center text-sm font-bold text-ink">{motto}</figcaption>}
      </figure>
    </header>
  );
}

export function CardLink({ href, title, text, note, theme, children }: {
  href: string;
  title: string;
  text: string;
  note?: string;
  theme?: string;
  children?: ReactNode;
}) {
  return (
    <Link href={href} data-theme={theme} className="panel lift group flex h-full flex-col overflow-hidden">
      {children}
      <span className="flex flex-1 flex-col p-5">
        <span className="font-comic text-3xl tracking-wide text-accent">{title}</span>
        <span className="mt-2 text-muted">{text}</span>
        {note && (
          <span className="mt-4 self-start rounded-full border-2 border-ink bg-pop px-3 py-1 text-sm font-bold text-ink">
            {note}
          </span>
        )}
      </span>
    </Link>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel reveal p-5">
      <h2 className="mb-3 font-comic text-3xl tracking-wide text-accent">{title}</h2>
      {children}
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
