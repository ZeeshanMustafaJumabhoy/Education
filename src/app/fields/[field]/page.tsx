import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Banner, Breadcrumbs, CardLink } from "@/components/ui";
import { fields, getField } from "@/lib/content";

type Props = { params: Promise<{ field: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => fields.map((field) => ({ field: field.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getField((await params).field)?.name };
}

export default async function FieldPage({ params }: Props) {
  const field = getField((await params).field);
  if (!field) notFound();

  return (
    <div data-theme={field.slug}>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Fields", href: "/fields" }, { label: field.name }]} />
      <Banner title={field.name} hero={field.slug} heroLabel={`${field.hero.name}, your ${field.name} guide`} motto={field.hero.motto}>
        <p>{field.summary}</p>
      </Banner>
      <ul className="stagger grid gap-5 sm:grid-cols-2">
        {field.subFields.map((sub) => (
          <li key={sub.slug}>
            <CardLink href={`/fields/${field.slug}/${sub.slug}`} title={sub.name} text={sub.summary} note="Game inside" />
          </li>
        ))}
      </ul>
    </div>
  );
}
