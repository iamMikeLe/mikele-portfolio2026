import { expect, test, type Locator } from "@playwright/test";

// toBeVisible() ignores clipping by an ancestor's overflow, so also check that the element is
// inside the viewport and is the element a user would actually hit at its centre.
async function expectReallyVisible(locator: Locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toBeInViewport();
  const isTopmost = await locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return hit !== null && element.contains(hit);
  });
  expect(isTopmost, "element is covered or clipped").toBe(true);
}

const appNames = ["Eat With Mike", "Football With Mike"];

test.describe("desktop", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('"My apps" opens with visible links and Escape closes it', async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: /My apps/ });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("link", { name: /Eat With Mike/ })).toBeHidden();

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    for (const name of appNames) {
      await expectReallyVisible(page.getByRole("link", { name: new RegExp(name) }));
    }

    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("link", { name: /Eat With Mike/ })).toBeHidden();
  });
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the burger opens the menu and choosing a link closes it", async ({ page }) => {
    await page.goto("/");
    const navigation = page.getByRole("navigation", { name: "Main" });
    const resumeLink = navigation.getByRole("link", { name: "Resume", exact: true });
    const burger = navigation.getByRole("button", { name: "Menu" });
    await expect(resumeLink).toBeHidden();

    await burger.click();
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    for (const name of appNames) {
      await expectReallyVisible(navigation.getByRole("link", { name: new RegExp(name) }));
    }
    await expectReallyVisible(navigation.getByRole("link", { name: "LinkedIn" }));
    await expectReallyVisible(navigation.getByRole("link", { name: "GitHub" }));

    await resumeLink.click();
    await expect(page).toHaveURL(/\/resume$/);
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(navigation.getByRole("link", { name: "LinkedIn" })).toBeHidden();
  });
});
