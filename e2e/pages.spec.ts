import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: { name: "Hello There!", level: 1 } },
  { path: "/resume", heading: { name: "Mike Le", level: 2 } },
  { path: "/hire-me", heading: { name: "Why Me?", level: 1 } },
] as const;

for (const { path, heading } of pages) {
  test(`${path} loads with its heading`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", heading)).toBeVisible();
  });
}

test("an unknown URL shows the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  const heading = page.getByRole("heading", { name: "This page doesn't exist" });
  await expect(heading).toBeVisible();
  const notFoundContent = page.locator("section.section", { has: heading });
  await expect(notFoundContent.getByRole("link", { name: "Home", exact: true })).toBeVisible();
});

test("/resume print media hides the navbar and shows the contact line", async ({ page }) => {
  await page.goto("/resume");
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  await expect(page.getByText("iam@mike-le.info")).toBeVisible();
});
