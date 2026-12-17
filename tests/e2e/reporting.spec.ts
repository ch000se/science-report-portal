import { expect, test } from "@playwright/test";

test("project lead builds a period report and switches language", async ({ page }) => {
  await page.goto("uk/reports/");
  await page.getByRole("link", { name: "Сформувати звіт за період" }).click();

  await page.getByLabel("Початок").fill("2025-01-01");
  await page.getByLabel("Кінець").fill("2025-12-31");
  await page.getByRole("button", { name: "Сформувати" }).click();

  const report = page.locator("#report");
  await expect(report).toContainText("Виконано результатів: 6 з 6");
  await expect(report).toContainText("Публікацій: 4 (з них у Scopus / WoS: 2)");
  await expect(report).toContainText("Заходів: 3, 260 учасників");

  await page.getByLabel("Початок").fill("2026-01-01");
  await page.getByLabel("Кінець").fill("2025-01-01");
  await page.getByRole("button", { name: "Сформувати" }).click();
  await expect(page.getByRole("alert")).toBeVisible();

  await page.getByRole("link", { name: "EN" }).click();
  await expect(page).toHaveURL(/\/en\/reports\/period\/\?from=2025-01-01&to=2025-12-31$/);
  await expect(page.locator("#report")).toContainText("Deliverables done: 6 of 6");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Period report");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("unknown address shows the custom 404 page", async ({ page }) => {
  const response = await page.goto("uk/does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Сторінку не знайдено");
  await page.getByRole("link", { name: "На головну" }).click();
  await expect(page).toHaveURL(/\/uk\/$/);
});
