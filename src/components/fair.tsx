import Image from "next/image";
import { fields } from "@/lib/content";
import { icons } from "./intro";

/** The fair's banner: both logos inside a collage of field tiles. */
export function Fair() {
  const half = Math.ceil(fields.length / 2);
  const tiles = (part: typeof fields) => (
    <div aria-hidden="true" className="mx-auto grid w-fit grid-cols-5 gap-1.5 p-1 sm:gap-3 lg:flex lg:flex-wrap lg:justify-center">
      {part.map((field, i) => (
        <span
          key={field.slug}
          data-theme={field.slug}
          className={`flex size-10 items-center justify-center rounded-2xl border-4 border-(--accent) bg-card text-2xl shadow-comic sm:size-16 sm:text-3xl ${i % 2 ? "rotate-6" : "-rotate-6"}`}
        >
          {icons[field.slug]}
        </span>
      ))}
    </div>
  );

  return (
    <section aria-label="Discover ED 2.0 education fair" className="panel mb-8 grid items-center gap-5 p-4 sm:p-5 text-center lg:grid-cols-[1fr_auto_1fr]">
      <div className="order-2 lg:order-1">{tiles(fields.slice(0, half))}</div>
      <div className="order-1 flex flex-col items-center lg:order-2">
        <Image src="/logos/discover-ed-2.svg" alt="Discover ED 2.0" width={1462} height={935} loading="eager" className="w-36 sm:w-72 max-lg:landscape:w-36" />
        <p className="mt-3 text-sm font-bold text-muted">An education fair by</p>
        <Image src="/logos/kpsiaj-youth-forum.svg" alt="KPSIAJ Youth Forum" width={1155} height={912} loading="eager" className="mt-1 w-28 sm:w-32" />
      </div>
      <div className="order-3">{tiles(fields.slice(half))}</div>
    </section>
  );
}
