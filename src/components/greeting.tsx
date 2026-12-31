"use client";

import { usePathname } from "next/navigation";
import { characters, greeting } from "@/lib/signup";
import { useStored } from "@/lib/storage";
import { Hero } from "./hero";

/** "Hello, Super Ali!" once the visitor has told us their name. */
export function Greeting({ fallback = null }: { fallback?: string | null }) {
  const name = useStored("game:name");
  const title = useStored("game:title");
  return name ? greeting(name, title) : fallback;
}

/** The character the visitor chose, or nothing before they have. */
function useCharacter() {
  const title = useStored("game:title");
  return characters.find((c) => c === title);
}

export function MyHero({ className = "" }: { className?: string }) {
  const character = useCharacter();
  return character ? <Hero field={character.toLowerCase()} className={className} /> : null;
}

/** The chosen title, or "hero", for sentences that speak to the visitor. */
export function HeroWord() {
  return useCharacter()?.toLowerCase() ?? "hero";
}

/** The greeting under the header. The home page already shows it large. */
export function HeaderGreeting() {
  const name = useStored("game:name");
  if (usePathname() === "/" || !name) return null;
  return (
    <p className="flex w-full items-center gap-2 pb-1 text-sm font-bold text-primary [overflow-wrap:anywhere]">
      <MyHero className="w-9 shrink-0" />
      <Greeting />
    </p>
  );
}
