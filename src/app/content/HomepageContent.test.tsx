import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomepageContent from "./HomepageContent";

describe("HomepageContent", () => {
  it("offers the Resume, Email me and LinkedIn links", () => {
    render(<HomepageContent />);

    expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute(
      "href",
      "mailto:iam@mike-le.info",
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/iammikele/",
    );
  });
});
