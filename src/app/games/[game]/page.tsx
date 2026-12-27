import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GamePlayer } from "@/components/game";
import { Banner, Breadcrumbs } from "@/components/ui";
import { games, getGame } from "@/content/games";
import { getField } from "@/lib/content";

type Props = { params: Promise<{ game: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => games.map((game) => ({ game: game.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getGame((await params).game)?.title };
}

export default async function GamePage({ params }: Props) {
  const game = getGame((await params).game);
  const field = game && getField(game.field);
  if (!game || !field) notFound();

  return (
    <div data-theme={game.field}>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Games", href: "/games" }, { label: game.title }]} />
      <Banner title={game.title} hero={game.field} heroLabel={`${field.hero.name}, your ${field.name} guide`} motto={field.hero.motto}>
        <p>{game.intro}</p>
      </Banner>
      {game.note && <p className="mb-6 rounded-xl bg-warning-bg p-4 text-warning-text">{game.note}</p>}
      <GamePlayer key={game.slug} game={game} />
    </div>
  );
}
