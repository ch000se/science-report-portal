import { expect, test } from "@playwright/test";

test("visitor filters publications and shares the filtered link", async ({ page }) => {
  await page.goto("uk/publications/");
  await expect(page.locator("#pub-count")).toHaveText("8");

  await page.getByLabel("Індексація").selectOption("scopus");
  await expect(page.locator("#pub-count")).toHaveText("4");
  await expect(page).toHaveURL(/indexing=scopus/);

  await page.getByLabel("Рік").selectOption("2025");
  await expect(page.locator("#pub-count")).toHaveText("2");

  await page.reload();
  await expect(page.getByLabel("Рік")).toHaveValue("2025");
  await expect(page.locator("#pub-count")).toHaveText("2");

  await page.getByRole("button", { name: "Скинути" }).click();
  await expect(page.locator("#pub-count")).toHaveText("8");
});

test("executor adds a publication with Crossref autofill", async ({ page }) => {
  await page.route("https://api.crossref.org/works/**", (route) =>
    route.fulfill({
      json: {
        message: {
          title: ["Redundancy-aware reliability forecasting"],
          author: [
            { given: "Taras", family: "Boiko" },
            { given: "Olena", family: "Koval" },
          ],
          "container-title": ["Journal of Software Reliability Studies"],
          issued: { "date-parts": [[2026, 11, 20]] },
        },
      },
    }),
  );
  await page.goto("uk/publications/new/");

  await page.getByRole("button", { name: "Сформувати запис" }).click();
  await expect(page.locator("#form-status")).toHaveText("Перевірте виділені поля.");
  await expect(page.locator("#f-title")).toBeFocused();

  await page.getByLabel("DOI").fill("https://doi.org/10.5555/srp.2026.009");
  await page.getByRole("button", { name: "Заповнити з Crossref" }).click();
  await expect(page.locator("#f-title")).toHaveValue("Redundancy-aware reliability forecasting");
  await expect(page.locator("#f-year")).toHaveValue("2026");

  await page.getByLabel("Дата публікації").fill("2026-11-20");
  await page.getByLabel("Scopus").check();
  await page.getByRole("button", { name: "Сформувати запис" }).click();

  const snippet = page.locator("#snippet");
  await expect(snippet).toContainText('id: "p9"');
  await expect(snippet).toContainText('authors: ["Taras Boiko","Olena Koval"]');
  await expect(snippet).toContainText('doi: "10.5555/srp.2026.009"');
});
