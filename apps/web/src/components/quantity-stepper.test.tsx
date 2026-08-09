import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { QuantityStepper } from "./quantity-stepper";

describe("QuantityStepper", () => {
  it("shows the current value", () => {
    render(<QuantityStepper value={3} onChange={vi.fn()} />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls onChange with an incremented value", async () => {
    const onChange = vi.fn();
    render(<QuantityStepper value={1} onChange={onChange} />);
    await userEvent.click(screen.getByLabelText("Increase quantity"));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("calls onChange with a decremented value", async () => {
    const onChange = vi.fn();
    render(<QuantityStepper value={2} onChange={onChange} />);
    await userEvent.click(screen.getByLabelText("Decrease quantity"));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("disables the decrement button at the min value", () => {
    render(<QuantityStepper min={1} value={1} onChange={vi.fn()} />);
    expect(screen.getByLabelText("Decrease quantity")).toBeDisabled();
  });

  it("disables the increment button at the max value", () => {
    render(<QuantityStepper max={5} value={5} onChange={vi.fn()} />);
    expect(screen.getByLabelText("Increase quantity")).toBeDisabled();
  });
});
