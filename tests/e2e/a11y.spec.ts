import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "",
  "team/",
  "workpackages/",
  "publications/",
  "publications/new/",
  "events/",
  "reports/",
  "reports/period/",
  "kpi/",
  "news/",
  "search/?q=koval",
  "admin/",
];

for (const lang of ["uk", "en"]) {
  for (const path of pages) {
    test(`${lang}/${path} has no WCAG 2.1 AA violations`, async ({ page }) => {
      await page.goto(`${lang}/${path}`);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const summary = results.violations.map(
        (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      );
      expect(summary).toEqual([]);
    });
  }
}

test("keyboard user reaches main content with the skip link", async ({ page }) => {
  await page.goto("uk/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "До основного вмісту" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
