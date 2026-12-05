import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PrintButton from "./PrintButton";

describe("PrintButton", () => {
  it("renders a button with its label", () => {
    render(<PrintButton />);

    expect(screen.getByRole("button", { name: "Print or save as PDF" })).toBeInTheDocument();
  });
});
