import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { games } from "../../src/content/games";
import { fields } from "../../src/lib/content";

const subPages = fields.flatMap((f) => f.subFields.map((s) => ({ path: `/fields/${f.slug}/${s.slug}`, name: s.name })));
const pages = ["/", "/fields", ...fields.map((f) => `/fields/${f.slug}`), ...subPages.map((s) => s.path), "/games", ...games.map((g) => `/games/${g.slug}`), "/quiz", "/parents", "/about"];

function collectProblems(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => ["error", "warning"].includes(message.type()) && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
  return problems;
}

async function axe(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
}

const noSidewaysScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

const next = (page: Page) => page.getByRole("button", { name: /^(Next|See my matches)$/ });

async function answer(page: Page, count: number, option = 0, from = 0) {
  for (let i = from; i < from + count; i++) {
    await expect(page.getByText(`Question ${i + 1} of 12`)).toBeVisible();
    await page.getByRole("radio").nth(option).check();
    await next(page).click();
  }
}

async function openQuiz(page: Page) {
  await page.goto("/quiz");
  await expect(page.getByRole("radio").first()).toBeVisible();
}

test.describe("exploring", () => {
  test("reaches a sub-field from home in three taps", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name: "Explore fields" }).click();
    await page.getByRole("link", { name: /Computer Science/ }).click();
    await page.getByRole("link", { name: /Cyber Security/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Cyber Security" })).toBeVisible();
  });

  test("every listed sub-field has all sections", async ({ page }) => {
    test.slow();
    expect(subPages).toHaveLength(38);
    for (const sub of subPages) {
      await page.goto(sub.path);
      await expect(page.getByRole("heading", { level: 1, name: sub.name })).toBeVisible();
      for (const name of ["A day at work", "Skills you will build", "You may like it if", "The hard parts", "How to get there", /^Try it/]) {
        await expect(page.getByRole("heading", { name })).toBeVisible();
      }
    }
  });

  test("each field has its own theme and guide", async ({ page }) => {
    test.slow();
    const colours = new Set<string>();
    for (const field of fields) {
      await page.goto(`/fields/${field.slug}`);
      await expect(page.getByRole("img", { name: new RegExp(field.hero.name) })).toBeVisible();
      colours.add(await page.locator(".banner").evaluate((el) => getComputedStyle(el).backgroundColor));
    }
    expect(colours.size).toBe(fields.length);

    const headings = new Set<string>();
    for (const field of fields) {
      await page.goto(`/fields/${field.slug}/${field.subFields[0].slug}`);
      const heading = page.getByRole("heading", { name: "A day at work" });
      headings.add(await heading.evaluate((el) => getComputedStyle(el).color));
    }
    expect(headings.size).toBe(fields.length);
  });

  test("remembers and clears the enjoyed answer without sending it", async ({ page }) => {
    await page.goto("/fields/law/family-law");
    await page.waitForLoadState("networkidle");
    const liked = page.getByRole("button", { name: "Yes, I liked it" });
    const sent: string[] = [];
    // Next.js may fetch a linked page ahead of time (a plain GET). Anything else would be sending data.
    page.on("request", (request) => {
      const prefetch = request.method() === "GET" && /[?&]_rsc=|\/_next\/static\//.test(request.url());
      if (!prefetch || /liked|enjoy/i.test(request.url())) sent.push(`${request.method()} ${request.url()}`);
    });
    await liked.click();
    await expect(liked).toHaveAttribute("aria-pressed", "true");
    expect(sent).toEqual([]);
    await page.reload();
    await expect(liked).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Clear" }).click();
    await expect(liked).toHaveAttribute("aria-pressed", "false");
  });

  test("unknown pages show a way back", async ({ page }) => {
    for (const path of ["/fields/nope", "/fields/law/nope", "/games/nope", "/nothing"]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.getByRole("link", { name: "See all fields" })).toBeVisible();
    }
  });
});

test.describe("quiz", () => {
  test("gives three results with reasons and sends nothing", async ({ page }) => {
    const problems = collectProblems(page);
    const bodies: string[] = [];
    page.on("request", (r) => (r.method() !== "GET" || r.url().includes("answers")) && bodies.push(r.url()));
    await openQuiz(page);
    await expect(next(page)).toBeDisabled();
    await answer(page, 12);
    await expect(page).toHaveURL(/\/quiz\/result$/);
    await expect(page.getByText(/^Why: you enjoy/)).toHaveCount(3);
    const names = await page.getByRole("heading", { level: 2 }).allTextContents();
    await page.reload();
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(names);
    await axe(page);
    for (const width of [360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await noSidewaysScroll(page);
    }
    await page.getByRole("button", { name: "Take the quiz again" }).click();
    await expect(page.getByText("Question 1 of 12")).toBeVisible();
    await expect(page.getByText("0 answered")).toBeVisible();
    expect(bodies).toEqual([]);
    expect(problems).toEqual([]);
  });

  test("goes back and keeps progress after a refresh", async ({ page }) => {
    await openQuiz(page);
    await answer(page, 3, 2);
    await page.getByRole("button", { name: "Back" }).click();
    await expect(page.getByRole("radio").nth(2)).toBeChecked();
    await page.reload();
    await expect(page.getByText("Question 4 of 12")).toBeVisible();
    await expect(page.getByText("3 answered")).toBeVisible();
  });

  test("sends a direct or damaged result visit to the quiz", async ({ page }) => {
    await page.goto("/quiz/result");
    await expect(page).toHaveURL(/\/quiz$/);
    await page.evaluate(() => localStorage.setItem("quiz:answers", "{broken"));
    await page.goto("/quiz/result");
    await expect(page).toHaveURL(/\/quiz$/);
    await expect(page.getByText("Question 1 of 12")).toBeVisible();
  });

  test("works when storage is blocked", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new Error("blocked");
        },
      });
    });
    // With no storage the visitor counts as new, so the welcome form comes first.
    await page.route("**/api/signup", (route) => route.fulfill({ status: 201, json: {} }));
    await page.goto("/quiz");
    await page.getByLabel("Your first name").fill("Ali");
    await page.getByText("Trailblazer", { exact: true }).click();
    await page.getByLabel("Email or phone number").fill("ali@example.com");
    await page.getByRole("button", { name: "Start my journey" }).click();
    await answer(page, 12, 1);
    await expect(page.getByText(/^Why: you enjoy/)).toHaveCount(3);
  });

  test("works by keyboard only", async ({ page }) => {
    await openQuiz(page);
    for (let i = 0; i < 12; i++) {
      await expect(page.getByText(`Question ${i + 1} of 12`)).toBeVisible();
      await page.getByRole("radio").first().focus();
      await page.keyboard.press("Space");
      await expect(next(page)).toBeEnabled();
      await page.keyboard.press("Enter");
    }
    await expect(page).toHaveURL(/\/quiz\/result$/);
  });

  test("can be cleared from the about page", async ({ page }) => {
    await openQuiz(page);
    await answer(page, 2);
    await page.goto("/about");
    await page.getByRole("button", { name: "Clear my saved answers" }).click();
    await expect(page.getByText("Cleared from this device.")).toBeVisible();
    await openQuiz(page);
    await expect(page.getByText("0 answered")).toBeVisible();
  });
});

test.describe("every page", () => {
  for (const path of pages) {
    test(`${path}: accessible, no errors, no sideways scroll`, async ({ page }) => {
      const problems = collectProblems(page);
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await axe(page);
      for (const width of [360, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await noSidewaysScroll(page);
      }
      expect(problems).toEqual([]);
    });
  }

  test("animations stop when reduced motion is asked for", async ({ page }) => {
    await page.goto("/");
    const name = () => page.locator(".float").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(await name()).toBe("float");
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect(await name()).toBe("none");
  });

  test("the pause button stops animations and is remembered", async ({ page }) => {
    await page.goto("/");
    const name = () => page.locator(".float").first().evaluate((el) => getComputedStyle(el).animationName);
    await page.getByRole("button", { name: "Pause animations" }).click();
    expect(await name()).toBe("none");
    await page.reload();
    await expect(page.getByRole("button", { name: "Turn animations on" })).toBeVisible();
    expect(await name()).toBe("none");
  });

  test("sends security headers", async ({ request }) => {
    const headers = (await request.get("/")).headers();
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
  });
});
