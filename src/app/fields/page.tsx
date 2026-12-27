import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { Breadcrumbs, CardLink, PageHeading } from "@/components/ui";
import { fields } from "@/lib/content";

export const metadata: Metadata = { title: "Fields" };

export default function Fields() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Fields" }]} />
      <PageHeading title="Choose your world">You are only looking. Nothing here is a final choice.</PageHeading>
      <ul className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <li key={field.slug}>
            <CardLink
              href={`/fields/${field.slug}`}
              theme={field.slug}
              title={field.name}
              text={field.summary}
              note={`${field.subFields.length} paths to explore`}
            >
              <span className="banner flex justify-center border-b-[3px] border-ink pt-3">
                <Hero field={field.slug} className="w-32 transition-transform group-hover:scale-110" />
              </span>
            </CardLink>
          </li>
        ))}
      </ul>
    </>
  );
}
