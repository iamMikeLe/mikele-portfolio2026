import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Navbar from "./Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("Navbar", () => {
  it("opens the menu with the toggle button and closes it when a link is chosen", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("link", { name: "Resume" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("can be operated with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.tab();
    await user.tab();
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("shows the name on the left and marks external links", () => {
    render(<Navbar />);

    expect(screen.getByRole("link", { name: "Mike Le" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "LinkedIn ↗" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Resume" })).not.toHaveAttribute("target");
  });
});
