import { expect, test } from "@playwright/test";

test("homepage renders key sections and boundary drawer flow", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Choose the Right Runtime. Deploy with Less Friction.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /^Preview$/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /^Roadmap$/ })).toBeVisible();

  await expect(
    page.getByRole("heading", { name: "A public snapshot of what we are shipping next" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /^Now$/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /^Next$/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /^Later$/ })).toBeVisible();

  await page.getByRole("button", { name: /^Boundary$/ }).click();
  await expect(page.getByRole("dialog", { name: "Public boundary" })).toBeVisible();
  await page.getByRole("button", { name: "Close boundary drawer" }).click();
  await expect(page.getByRole("dialog", { name: "Public boundary" })).toHaveCount(0);
});
