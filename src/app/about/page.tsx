import type { Metadata } from "next";
import { ClearData } from "@/components/clear-data";
import { Breadcrumbs, PageHeading, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <PageHeading title="About">{site.tagline} from {site.name}, {site.organisation}. It helps students explore new fields and find their own journey.</PageHeading>
      <div className="grid gap-5 md:grid-cols-2">
        <Section title="Reading your results">
          <p>The quiz compares what you say you enjoy with what each path often involves. It is not a test of ability.</p>
        </Section>
        <Section title="Our information">
          <p>
            Pages marked as draft have not been checked by someone in that field. Study paths describe the usual route in
            Pakistan. Confirm admission rules with the university or council before you decide. Each page lists a source.
          </p>
        </Section>
        <Section title="Your privacy">
          <p>No account, no tracking, no ads. Your quiz and game answers stay on this device.</p>
          <p className="mt-2">
            The welcome form sends your name and your email or phone number to the forum, which keeps them to know who
            visited and to contact you. To have them deleted, ask the forum team. Clearing the data below removes only
            the copy on this device.
          </p>
          <ClearData />
        </Section>
      </div>
    </>
  );
}
