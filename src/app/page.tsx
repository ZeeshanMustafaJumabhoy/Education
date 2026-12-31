import Link from "next/link";
import { Dragon } from "@/components/dragon";
import { Fair } from "@/components/fair";
import { Greeting, HeroWord, MyHero } from "@/components/greeting";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { button, CardLink } from "@/components/ui";
import { fields } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Intro />
      <Fair />
      <header className="banner panel mb-10 px-4 pb-6 pt-16 text-center sm:p-12" style={{ background: "var(--night)" }}>
        <Dragon />
        <span className="comet" aria-hidden="true" />
        <MyHero className="pop mx-auto -mt-10 w-32 sm:w-40" />
        <h1 className="pop font-comic text-5xl tracking-wide [overflow-wrap:anywhere] [text-shadow:4px_4px_0_#000] sm:text-7xl">
          <Greeting fallback="Not sure what to do next?" />
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Every <HeroWord /> starts there. Explore new fields, try small missions and notice what you enjoy.
        </p>
        <div className="mx-auto mt-6 flex max-w-xs flex-col gap-4 text-ink sm:max-w-none sm:flex-row sm:justify-center">
          <Link href="/quiz" className={`${button} bg-pop!`}>Take the quiz</Link>
          <Link href="/games" className={button}>Play games</Link>
          <Link href="/fields" className={button}>Explore fields</Link>
        </div>
        <div aria-hidden="true" className="wave mt-6 flex flex-wrap justify-center">
          {fields.map((field) => (
            <span key={field.slug} data-theme={field.slug} className="w-1/5 max-w-32">
              <Hero field={field.slug} className="w-full" />
            </span>
          ))}
        </div>
      </header>
      <h2 className="mb-4 font-comic text-4xl tracking-wide text-primary">Choose your world</h2>
      <ul className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <li key={field.slug} className="reveal">
            <CardLink href={`/fields/${field.slug}`} theme={field.slug} title={field.name} text={field.summary} note={`Guide: ${field.hero.name}`} />
          </li>
        ))}
      </ul>
    </>
  );
}
