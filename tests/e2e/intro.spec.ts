import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const intro = (page: Page) => page.getByRole("dialog", { name: "Your journey begins" });
const skip = (page: Page) => page.getByRole("button", { name: "Skip" });

test.describe("opening animation", () => {
  test("plays once, ends by itself after about 7 seconds", async ({ page }) => {
    await page.goto("/");
    await expect(intro(page)).toBeVisible();
    await expect(intro(page)).toBeHidden({ timeout: 8500 });
    await page.reload();
    await expect(intro(page)).toBeHidden();
  });

  test("shows a stop on the roadmap for every field, at an unhurried pace", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".intro .intro-stop text").filter({ hasNotText: "🏆" })).toHaveCount(10);
    await page.waitForTimeout(5000);
    await expect(intro(page)).toBeVisible();
  });

  test("can be skipped by click and stays skipped", async ({ page }) => {
    await page.goto("/");
    await skip(page).click();
    await expect(intro(page)).toBeHidden({ timeout: 500 });
    await page.getByRole("link", { name: "Parents" }).click();
    await page.getByRole("link", { name: /KPSIAJ Youth Forum/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Hello, Super Tester!" })).toBeVisible();
    await expect(intro(page)).toBeHidden();
  });

  test("can be skipped by keyboard", async ({ page }) => {
    await page.goto("/");
    await expect(skip(page)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(intro(page)).toBeHidden({ timeout: 500 });
  });

  test("is not shown with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(intro(page)).toBeHidden();
  });

  test("is not shown when animations are paused", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("game:still", "yes"));
    await page.goto("/");
    await expect(intro(page)).toBeHidden();
  });

  test("is not shown on other pages", async ({ page }) => {
    await page.goto("/fields");
    await expect(intro(page)).toBeHidden();
  });

  test("still ends when storage is blocked", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new Error("blocked");
        },
      });
    });
    await page.goto("/");
    await expect(intro(page)).toBeVisible();
    await expect(intro(page)).toBeHidden({ timeout: 8500 });
  });

  test("is accessible and fits every width while playing", async ({ page }) => {
    await page.goto("/");
    // Hold every animation on its final frame before the exit, so it can be inspected.
    await page.addStyleTag({ content: ".intro, .intro * { animation-play-state: paused !important; animation-delay: 0s !important; }" });
    await expect(intro(page)).toBeVisible();
    expect((await new AxeBuilder({ page }).include(".intro").analyze()).violations).toEqual([]);
    for (const width of [360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 700 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await expect(skip(page)).toBeInViewport();
    }
  });
});

test("shows both logos on the home page, header and footer", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Discover ED 2.0 education fair" })).toBeVisible();
  const logos = page.locator('img[src^="/logos/"]:visible');
  await expect(logos).toHaveCount(5);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});
