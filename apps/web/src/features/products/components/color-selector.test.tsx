import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ColorSelector } from "./color-selector";

const colors = [
  { name: "Purple", value: "#816DFA" },
  { name: "Black", value: "#000000", selected: true },
  { name: "Gold", value: "#B88E2F" }
];

describe("ColorSelector", () => {
  it("marks the selected color as pressed", () => {
    render(<ColorSelector colors={colors} selected="#000000" onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Black" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Gold" })).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onChange with the clicked color value", async () => {
    const onChange = vi.fn();
    render(<ColorSelector colors={colors} selected="#000000" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Gold" }));
    expect(onChange).toHaveBeenCalledWith("#B88E2F");
  });
});
