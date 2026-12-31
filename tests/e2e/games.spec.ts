import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { games } from "../../src/content/games";
import type { Command, Mission } from "../../src/lib/games";

const labels: Record<Command, string> = { forward: "+ Forward", left: "+ Turn left", right: "+ Turn right" };

async function solve(page: Page, mission: Mission) {
  const board = page.locator("section[aria-labelledby='mission-title']");
  switch (mission.kind) {
    case "pick":
      await board.getByRole("button", { name: mission.options.find((o) => o.correct)!.label, exact: true }).click();
      break;
    case "collect":
      for (const item of mission.items.filter((i) => i.correct)) await board.getByRole("checkbox", { name: item.label }).check();
      await board.getByRole("button", { name: "Check" }).click();
      break;
    case "match":
      for (const row of mission.rows) {
        await board.getByRole("group", { name: row.label }).getByRole("radio", { name: mission.choices[row.answer], exact: true }).check();
      }
      await board.getByRole("button", { name: "Check" }).click();
      break;
    case "order":
      for (const step of mission.steps) await board.getByRole("button", { name: step, exact: true }).click();
      break;
    case "train":
      for (const photo of mission.photos) await board.getByRole("button", { name: `${photo.colour} ${photo.animal}`, exact: true }).click();
      await board.getByRole("button", { name: "Train and test" }).click();
      break;
    case "program": {
      const steps = board.getByRole("button", { name: /^Remove step/ });
      while (await steps.count()) await steps.first().click();
      for (const command of mission.solution) await board.getByRole("button", { name: labels[command] }).click();
      await board.getByRole("button", { name: "Run" }).click();
    }
  }
  await expect(page.getByText(mission.done)).toBeVisible();
}

for (const game of games) {
  test(`finishes ${game.title} on a small phone, accessibly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(m.text()));
    page.on("pageerror", (error) => problems.push(error.message));
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/games/${game.slug}`);

    for (const [i, mission] of game.missions.entries()) {
      await expect(page.getByText(`Mission ${i + 1} of ${game.missions.length}`)).toBeVisible();
      await page.getByRole("button", { name: "Hint" }).click();
      await page.getByRole("button", { name: "Show the answer" }).click();
      await expect(page.getByText(mission.hint[1])).toBeVisible();
      await solve(page, mission);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await page.getByRole("button", { name: /^(Next mission|Finish game)$/ }).click();
    }

    await expect(page.getByRole("heading", { name: "Game complete!" })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: "Game complete!" })).toBeVisible();
    await page.getByRole("button", { name: "Play again" }).click();
    await expect(page.getByText(`Mission 1 of ${game.missions.length}`)).toBeVisible();
    expect(problems).toEqual([]);
  });
}

test("explains a hard word with a picture and a safe link", async ({ page }) => {
  await page.goto("/games/train-the-robot");
  const chip = page.getByRole("button", { name: "Model", exact: true });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("A program that learned a skill from many examples.")).toBeVisible();
  const link = page.getByRole("link", { name: /Learn more/ });
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noreferrer");
  await chip.click();
  await expect(link).toBeHidden();
});

test("a wrong move explains why and allows another try", async ({ page }) => {
  await page.goto("/games/network-rescue");
  await page.getByRole("button", { name: "delete all files" }).click();
  await expect(page.getByText(/^Not quite, try again\./)).toBeVisible();
  await expect(page.getByRole("button", { name: "Next mission" })).toBeHidden();
  await page.getByRole("button", { name: "scan the school network" }).click();
  await expect(page.getByRole("button", { name: "Next mission" })).toBeVisible();
});

test("narrow training leaves the robot lost, and a bad program bumps", async ({ page }) => {
  await page.goto("/games/train-the-robot");
  await page.getByRole("button", { name: "white cat", exact: true }).click();
  await page.getByRole("button", { name: "Train and test" }).click();
  await expect(page.getByText("Robot is lost").first()).toBeVisible();
  await page.goto("/games/robot-path");
  for (let i = 0; i < 4; i++) await page.getByRole("button", { name: "+ Forward" }).click();
  await page.getByRole("button", { name: "Run" }).click();
  await expect(page.getByText(/^Bump!/)).toBeVisible();
});

test("works by keyboard, keeps progress, and clears from About", async ({ page }) => {
  await page.goto("/games/network-rescue");
  await page.getByRole("button", { name: "scan the school network" }).focus();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Next mission" }).focus();
  await page.keyboard.press("Enter");
  await page.reload();
  await expect(page.getByText("Mission 2 of 5")).toBeVisible();
  await page.goto("/about");
  await page.getByRole("button", { name: "Clear my saved answers" }).click();
  await page.goto("/games/network-rescue");
  await expect(page.getByText("Mission 1 of 5")).toBeVisible();
});

test("is reachable from the journey pages", async ({ page }) => {
  test.slow();
  for (const game of games) {
    await page.goto(`/fields/${game.field}${game.subField ? `/${game.subField}` : ""}`);
    await page.getByRole("link", { name: "Start the game" }).click();
    await expect(page).toHaveURL(new RegExp(`/games/${game.slug}$`));
  }
});
