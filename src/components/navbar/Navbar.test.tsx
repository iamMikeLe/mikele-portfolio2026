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

    expect(screen.getByRole("link", { name: "Mike Le - Praha" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Resume" })).not.toHaveAttribute("target");
  });

  describe("apps menu", () => {
    it("opens with the button and shows the apps and the old portfolio", async () => {
      const user = userEvent.setup();
      render(<Navbar />);

      const button = screen.getByRole("button", { name: /My apps/ });
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("link", { name: /Eat With Mike/ })).not.toBeInTheDocument();

      await user.click(button);
      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByText("Other apps I've built")).toBeVisible();
      const eat = screen.getByRole("link", { name: "Eat With Mike ↗" });
      expect(eat).toHaveAttribute("href", "https://eatwith.mike-le.info/");
      expect(eat).toHaveAttribute("target", "_blank");
      expect(eat).toHaveAttribute("rel", "noopener noreferrer");
      expect(screen.getByRole("link", { name: "Football With Mike ↗" })).toHaveAttribute(
        "href",
        "https://fotbal.mike-le.info/",
      );
      expect(screen.getByRole("link", { name: "Old portfolio (2018) ↗" })).toHaveAttribute(
        "href",
        "https://oldportfolio.mike-le.info/",
      );
    });

    it("closes with Escape and returns focus to the button", async () => {
      const user = userEvent.setup();
      render(<Navbar />);
      const button = screen.getByRole("button", { name: /My apps/ });

      await user.click(button);
      await user.tab();
      expect(screen.getByRole("link", { name: "Eat With Mike ↗" })).toHaveFocus();
      await user.keyboard("{Escape}");
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveFocus();
    });

    it("closes on a click outside", async () => {
      const user = userEvent.setup();
      render(<Navbar />);
      const button = screen.getByRole("button", { name: /My apps/ });

      await user.click(button);
      await user.click(document.body);
      expect(button).toHaveAttribute("aria-expanded", "false");
    });

    it("closes when an app is chosen and closes the mobile menu", async () => {
      const user = userEvent.setup();
      render(<Navbar />);
      const toggle = screen.getByRole("button", { name: "Menu" });
      const button = screen.getByRole("button", { name: /My apps/ });

      await user.click(toggle);
      await user.click(button);
      await user.click(screen.getByRole("link", { name: "Football With Mike ↗" }));
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(toggle).toHaveAttribute("aria-expanded", "false");
    });
  });

  it("shows LinkedIn and GitHub as icon links with names and tooltips", () => {
    render(<Navbar />);

    const linkedIn = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedIn).toHaveAttribute("href", "https://www.linkedin.com/in/iammikele/");
    expect(linkedIn).toHaveAttribute("target", "_blank");
    expect(linkedIn).toHaveAttribute("title", "LinkedIn");
    const gitHub = screen.getByRole("link", { name: "GitHub" });
    expect(gitHub).toHaveAttribute("href", "https://github.com/iamMikeLe");
    expect(gitHub).toHaveAttribute("target", "_blank");
    expect(gitHub).toHaveAttribute("title", "GitHub");
  });
});
