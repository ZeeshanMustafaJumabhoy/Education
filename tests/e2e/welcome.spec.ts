import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

test.use({ storageState: { cookies: [], origins: [] } });

const form = (page: Page) => page.getByRole("dialog", { name: /Every journey begins with a name/ });
const nameBox = (page: Page) => page.getByLabel("Your first name");
const contactBox = (page: Page) => page.getByLabel("Email or phone number");
const start = (page: Page) => page.getByRole("button", { name: "Start my journey" });

/** Stands in for the database and records what the browser sends. */
async function mockSignup(page: Page, status = 201) {
  const sent: unknown[] = [];
  await page.route("**/api/signup", (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ status, json: {} });
  });
  return sent;
}

test.describe("welcome form", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("needs a name and a contact, then greets by name everywhere", async ({ page }) => {
    const sent = await mockSignup(page);
    await page.goto("/");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await expect(form(page)).toBeVisible();
    await start(page).click();
    await expect(page.getByText("Write your name, using letters.")).toBeVisible();
    await nameBox(page).fill("Ali");
    await start(page).click();
    await expect(page.getByText("Write an email or a phone number.")).toBeVisible();
    expect(sent).toEqual([]);

    await contactBox(page).fill("0300 1234567");
    await start(page).click();
    await expect(page.getByText("Tap the one that is you.")).toBeVisible();
    await page.getByText("Visionary", { exact: true }).click();
    await start(page).click();
    await expect(form(page)).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: "Hello, Visionary Ali!" })).toBeVisible();
    expect(sent).toEqual([{ name: "Ali", contact: "0300 1234567", website: "" }]);

    await page.goto("/games");
    await expect(page.getByText("Hello, Visionary Ali!")).toBeVisible();
    await expect(form(page)).toBeHidden();
  });

  test("works by keyboard and lets the student in when saving fails", async ({ page }) => {
    await mockSignup(page, 503);
    await page.goto("/quiz");
    await expect(nameBox(page)).toBeFocused();
    await page.keyboard.type("Sara");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await expect(page.getByRole("radio", { name: "Trailblazer", exact: true })).toBeChecked();
    await contactBox(page).fill("sara@example.com");
    await page.keyboard.press("Enter");
    await expect(form(page)).toBeHidden();
    await expect(page.getByText("Hello, Trailblazer Sara!")).toBeVisible();
  });

  test("is asked on any page but leaves the privacy page readable", async ({ page }) => {
    await page.goto("/fields/law");
    await expect(form(page)).toBeVisible();
    await page.getByRole("link", { name: "About your privacy" }).click();
    await expect(page.getByText(/sends your name and your email or phone number/)).toBeVisible();
    await expect(form(page)).toBeHidden();
  });

  test("is accessible and fits every width, also with a long name", async ({ page }) => {
    await mockSignup(page);
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/");
    await expect(form(page)).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await nameBox(page).fill("Abcdefghijklmnopqrstuvwxyzabcd");
    await page.getByText("Trailblazer", { exact: true }).click();
    await contactBox(page).fill("a@example.com");
    await start(page).click();
    await expect(form(page)).toBeHidden();
    for (const width of [320, 360, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ["/", "/parents"]) {
        await page.goto(path);
        await expect(page.getByText(/^Hello, Trailblazer Abc/)).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      }
    }
  });
});

test("the form comes after the opening animation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "Your journey begins" })).toBeVisible();
  await expect(form(page)).toBeHidden();
  await expect(form(page)).toBeVisible({ timeout: 9000 });
});
