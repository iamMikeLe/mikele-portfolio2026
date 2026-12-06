import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound from "./not-found";

describe("NotFound", () => {
  it("says the page is missing and links to the pages that exist", () => {
    render(<NotFound />);

    expect(screen.getByRole("heading", { level: 1, name: /doesn't exist/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: "Cover letter" })).toHaveAttribute("href", "/hire-me");
  });
});
