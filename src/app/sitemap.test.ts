import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the three pages with absolute urls", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://mike-le.info/",
      "https://mike-le.info/resume",
      "https://mike-le.info/hire-me",
    ]);
  });
});
