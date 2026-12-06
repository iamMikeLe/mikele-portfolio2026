import { expect, type Locator } from "@playwright/test";

// toBeVisible() ignores clipping by an ancestor's overflow, so also check that the element is
// inside the viewport and is the element a user would actually hit at its centre.
export async function expectReallyVisible(locator: Locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toBeInViewport();
  const isTopmost = await locator.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return hit !== null && element.contains(hit);
  });
  expect(isTopmost, "element is covered or clipped").toBe(true);
}
