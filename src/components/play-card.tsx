import Link from "next/link";
import type { Game } from "@/lib/games";
import { button } from "./ui";

export function PlayCard({ game }: { game: Game }) {
  return (
    <section className="panel reveal mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
      <div>
        <h2 className="font-comic text-3xl tracking-wide text-accent">Play: {game.title}</h2>
        <p>{game.tagline} {game.missions.length} short missions.</p>
      </div>
      <Link href={`/games/${game.slug}`} className={`${button} bg-pop!`}>Start the game</Link>
    </section>
  );
}
