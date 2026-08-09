import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SizeSelector } from "./size-selector";

const sizes = [
  { label: "L", value: "l", selected: true },
  { label: "XL", value: "xl" },
  { label: "XS", value: "xs" }
];

describe("SizeSelector", () => {
  it("marks the selected size as pressed", () => {
    render(<SizeSelector selected="l" sizes={sizes} onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "L" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "XL" })).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onChange with the clicked size value", async () => {
    const onChange = vi.fn();
    render(<SizeSelector selected="l" sizes={sizes} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "XL" }));
    expect(onChange).toHaveBeenCalledWith("xl");
  });
});
