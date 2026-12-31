import { expect, test } from "@playwright/test";
import { fields } from "../../src/lib/content";

const path = "/fields/computer-science/cyber-security";
test.describe("sub field clip", () => {
  // A named visitor who has not watched any clip yet.
  test.use({ storageState: { cookies: [], origins: [] } });
  test.beforeEach(({ page }) => page.addInitScript(() => localStorage.setItem("game:name", "Tester")));

  for (const [width, height] of [[320, 568], [844, 390]]) {
    test(`opens once, fits ${width}x${height} and can be replayed`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const dialog = page.getByRole("dialog", { name: "Cyber Security" });
      await expect(dialog).toBeVisible();
      expect(await page.evaluate(() => document.querySelector(".clip")!.scrollWidth - document.querySelector(".clip")!.clientWidth)).toBeLessThanOrEqual(0);
      await dialog.getByRole("button", { name: "Continue" }).click();
      await expect(dialog).toBeHidden();

      await page.reload();
      await expect(page.getByRole("button", { name: "Watch what they do" })).toBeVisible();
      await expect(dialog).toBeHidden();
      await page.getByRole("button", { name: "Watch what they do" }).click();
      await dialog.getByRole("button", { name: "Replay" }).click();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    });
  }

  test("every sub field has a clip that fits a small phone", async ({ page }) => {
    test.setTimeout(240_000);
    await page.setViewportSize({ width: 320, height: 568 });
    const missing: string[] = [];
    for (const field of fields) {
      for (const sub of field.subFields) {
        await page.goto(`/fields/${field.slug}/${sub.slug}`);
        const dialog = page.getByRole("dialog", { name: sub.name });
        const shown = await dialog.waitFor({ timeout: 4000 }).then(() => true, () => false);
        const over = shown ? await page.evaluate(() => document.querySelector(".clip")!.scrollWidth - document.querySelector(".clip")!.clientWidth) : 0;
        if (!shown || over > 0 || (await dialog.locator("li").count()) !== 3) missing.push(`${field.slug}/${sub.slug}`);
      }
    }
    expect(missing).toEqual([]);
  });

  test("does not open by itself when motion is reduced", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.getByRole("button", { name: "Watch what they do" }).click();
    await expect(page.getByText("The attack is stopped and people's data stays safe.")).toBeVisible();
  });
});
