import { expect, test } from "@playwright/test";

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

  test("does not open by itself when motion is reduced", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.getByRole("button", { name: "Watch what they do" }).click();
    await expect(page.getByText("The attack is stopped and people's data stays safe.")).toBeVisible();
  });
});
