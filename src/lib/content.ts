import { computerScience } from "../content/computer-science";
import { education, law, medical, psychology } from "../content/other-fields";
import { business, computing, emerging, engineering, finance, legalStudies, media, moreHealth, sociology, specialEducation } from "../content/more-fields";
import { catalogueSchema, type Field, type SubField } from "./schema";

// Parsed when the module loads, so invalid content fails the build.
export const fields: Field[] = catalogueSchema.parse([
  {
    slug: "computer-science",
    name: "IT and Computer Science",
    summary: "Create software, work with data and keep systems safe.",
    hero: { name: "Byte Blade", motto: "Every bug has a weakness." },
    subFields: [...computerScience, computing],
  },
  {
    slug: "law",
    name: "Law",
    summary: "Help people and organisations understand rights, rules and disputes.",
    hero: { name: "Crimson Scale", motto: "Everyone deserves a fair hearing." },
    subFields: [...law, legalStudies],
  },
  {
    slug: "medical",
    name: "Health and Medical",
    summary: "Care for health: doctors, dentists, nurses, pharmacists and therapists.",
    hero: { name: "Aoi Pulse", motto: "Steady hands, kind heart." },
    subFields: [...medical, ...moreHealth],
  },
  {
    slug: "psychology",
    name: "Psychology and Society",
    summary: "Study how people and communities think, feel and behave, and support them.",
    hero: { name: "Mira Mind", motto: "Listening is a superpower." },
    subFields: [...psychology, sociology],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Help others learn, in classrooms and behind them.",
    hero: { name: "Sensei Spark", motto: "Light one mind, then another." },
    subFields: [...education, specialEducation],
  },
  {
    slug: "business",
    name: "Business",
    summary: "Start ideas, manage risk and reach customers.",
    hero: { name: "Captain Venture", motto: "Small start, big dream." },
    subFields: business,
  },
  {
    slug: "accounts-finance",
    name: "Accounts and Finance",
    summary: "Look after money, records and plans.",
    hero: { name: "Ledger Ninja", motto: "Every rupee tells a story." },
    subFields: finance,
  },
  {
    slug: "engineering",
    name: "Engineering",
    summary: "Design and build the machines and links we rely on.",
    hero: { name: "Gear Titan", motto: "Test it, break it, make it better." },
    subFields: engineering,
  },
  {
    slug: "emerging",
    name: "Emerging Fields",
    summary: "Design, art and new ways to keep people safe.",
    hero: { name: "Nova Brush", motto: "Imagine it, then make it real." },
    subFields: emerging,
  },
  {
    slug: "media",
    name: "Media and Journalism",
    summary: "Find the truth and tell it well.",
    hero: { name: "Echo Kite", motto: "Check first, then speak." },
    subFields: media,
  },
]);

export const getField = (slug: string) => fields.find((field) => field.slug === slug);

export const getSubField = (fieldSlug: string, subSlug: string): SubField | undefined =>
  getField(fieldSlug)?.subFields.find((sub) => sub.slug === subSlug);
