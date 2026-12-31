import type { Metadata } from "next";
import { Bangers, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HeaderGreeting } from "@/components/greeting";
import { IntroScript } from "@/components/intro";
import { MotionToggle } from "@/components/motion-toggle";
import { Welcome } from "@/components/welcome";
import { site } from "@/lib/site";
import "./globals.css";

// Downloaded at build time and served from this site; visitors make no request to Google.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers" });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

const links = [
  { href: "/fields", label: "Fields" },
  { href: "/games", label: "Games" },
  { href: "/quiz", label: "Quiz" },
  { href: "/parents", label: "Parents" },
  { href: "/about", label: "About" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The intro script sets an attribute on <html> before React starts.
    <html lang="en" className={`${jakarta.variable} ${bangers.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <IntroScript />
        <a href="#main" className="sr-only focus:not-sr-only focus:block focus:bg-card focus:p-3">
          Skip to content
        </a>
        <header className="border-b-[3px] border-ink bg-card">
          <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2">
              <Image src="/logos/kpsiaj-mark.svg" alt="" width={500} height={879} loading="eager" className="h-11 w-auto" />
              <span className="flex flex-col">
                <span className="font-comic text-2xl tracking-wide text-primary">{site.name}</span>
                <span className="text-xs font-bold text-muted">{site.tagline}</span>
              </span>
            </Link>
            <ul className="flex w-full justify-between font-semibold sm:w-auto sm:gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 min-w-11 items-center justify-center decoration-pop decoration-4 underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <HeaderGreeting />
          </nav>
        </header>
        <main id="main" className="mx-auto max-w-5xl px-4 py-8">
          {children}
        </main>
        <footer className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted">
          <div className="mb-4 flex flex-wrap items-center gap-6">
            <Image src="/logos/kpsiaj-youth-forum.svg" alt="" width={1155} height={912} className="w-28" />
            <Image src="/logos/discover-ed-2.svg" alt="Discover ED 2.0" width={1462} height={935} className="w-32" />
          </div>
          <p className="font-bold text-foreground">{site.name}</p>
          <p className="mb-3">{site.organisation}</p>
          This site helps you explore. Talk to your family and teachers before you decide.
          <div>
            <MotionToggle />
          </div>
        </footer>
        <Welcome />
      </body>
    </html>
  );
}
