import { expect, test } from "@playwright/test";
import { games } from "../../src/content/games";
import { fields } from "../../src/lib/content";

const subPages = fields.flatMap((f) => f.subFields.map((s) => `/fields/${f.slug}/${s.slug}`));
const routes = ["/", "/fields", ...fields.map((f) => `/fields/${f.slug}`), ...subPages, "/games", ...games.map((g) => `/games/${g.slug}`), "/quiz", "/quiz/result", "/parents", "/about", "/nope"];

test("every page fits phones and tablets, with tappable buttons", async ({ browser }) => {
  test.setTimeout(900_000);
  const found = new Map<string, string[]>();
  for (const [width, height] of [[320, 568], [390, 844], [440, 956], [844, 390], [768, 1024]]) {
    const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of routes) {
      await page.goto(route);
      const issues = await page.evaluate(() => {
        const out: string[] = [];
        const vw = document.documentElement.clientWidth;
        const over = document.documentElement.scrollWidth - vw;
        if (over > 0) out.push(`page scrolls sideways by ${over}px (vw ${vw}, inner ${innerWidth})`);
        if (innerWidth > vw) out.push(`zoomed out: inner ${innerWidth} > ${vw}`);
        const name = (e: Element) => `${e.tagName.toLowerCase()}.${String(e.getAttribute("class") ?? "").slice(0, 50)} "${(e.textContent ?? "").trim().slice(0, 30)}"`;
        for (const e of document.querySelectorAll<HTMLElement>("body *")) {
          const r = e.getBoundingClientRect();
          if (!r.width || e.closest(".sr-only, svg") && e.tagName !== "svg") continue;
          if (!e.closest(".banner") && (r.right > vw + 1 || r.left < -1)) out.push(`outside screen: ${name(e)}`);
          if (e.clientWidth && e.scrollWidth > e.clientWidth + 1 && !e.matches(".banner, .sr-only")) out.push(`content wider than box: ${name(e)}`);
          if (e.matches("button, a, input, select, summary, label:has(input)")) {
            const box = e.matches("input") ? (e.closest("label") ?? e).getBoundingClientRect() : r;
            const inline = e.matches("a") && getComputedStyle(e).display === "inline";
            if (!inline && (box.height < 43.5 || box.width < 23.5)) out.push(`small tap ${Math.round(box.width)}x${Math.round(box.height)}: ${name(e)}`);
          }
        }
        return out;
      });
      for (const issue of issues) found.set(issue, [...(found.get(issue) ?? []), `${width}${route}`]);
    }
    await page.close();
  }
  expect([...found].map(([issue, where]) => `${issue} @ ${where.slice(0, 3).join(" ")}`)).toEqual([]);
});
