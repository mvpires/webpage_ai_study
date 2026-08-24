import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Landing page", () => {
  test("H1 is visible on load", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Engineering High-Fidelity Worlds/i })
    ).toBeVisible();
  });

  test("Services grid switches to 1 column on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const grid = page.locator("#services >> .grid");
    await expect(grid).toBeVisible();

    const gridTemplateColumns = await grid.evaluate(
      (el) => getComputedStyle(el).gridTemplateColumns
    );
    const columnCount = gridTemplateColumns.trim().split(/\s+/).length;
    expect(columnCount).toBe(1);
  });

  test("Services grid switches to 2 columns on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const grid = page.locator("#services >> .grid");
    const gridTemplateColumns = await grid.evaluate(
      (el) => getComputedStyle(el).gridTemplateColumns
    );
    const columnCount = gridTemplateColumns.trim().split(/\s+/).length;
    expect(columnCount).toBe(2);
  });

  test("Primary CTA links to the contact mailto address", async ({ page }) => {
    await page.goto("/");
    const cta = page
      .locator("#contact")
      .getByRole("link", { name: "Get a Technical Consultation" });
    await expect(cta).toHaveAttribute("href", "mailto:test@test.com");
  });

  test("Video element is present, muted, looping, and inline", async ({ page }) => {
    await page.goto("/");
    const video = page.locator("video");
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute("muted", "");
    await expect(video).toHaveAttribute("loop", "");
    await expect(video).toHaveAttribute("playsinline", "");
  });

  test("Page has no critical or serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    // Hero CTAs fade/rise in on mount; wait for the transition to settle so
    // axe scans steady-state colors instead of a transient low-opacity frame.
    await expect(page.getByTestId("hero-ctas")).toHaveCSS("opacity", "1");

    const results = await new AxeBuilder({ page }).analyze();
    const seriousOrWorse = results.violations.filter((v) =>
      ["critical", "serious"].includes(v.impact ?? "")
    );
    expect(seriousOrWorse, JSON.stringify(seriousOrWorse, null, 2)).toEqual([]);
  });
});
