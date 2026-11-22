import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Container } from "./container";
import { EmptyState, ErrorMessage } from "./query-state";
import { QuantityStepper } from "./quantity-stepper";
import { Rating } from "./rating";
import { Tabs } from "./tabs";

describe("QuantityStepper", () => {
  it("increments, decrements and respects bounds", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<QuantityStepper max={3} min={1} onChange={onChange} value={1} />);
    const user = userEvent.setup();

    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(onChange).toHaveBeenCalledWith(2);

    rerender(<QuantityStepper max={3} min={1} onChange={onChange} value={3} />);
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(onChange).toHaveBeenLastCalledWith(2);
  });
});

describe("Rating", () => {
  it("exposes the rating to assistive tech", () => {
    render(<Rating value={4.4} />);
    expect(screen.getByRole("img", { name: "Rated 4.4 out of 5" })).toBeInTheDocument();
  });
});

describe("Tabs", () => {
  it("shows the active panel", async () => {
    render(
      <Tabs
        tabs={[
          { key: "a", label: "A", content: "Panel A" },
          { key: "b", label: "B", content: "Panel B" },
        ]}
      />,
    );
    const user = userEvent.setup();

    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
    await user.click(screen.getByRole("tab", { name: "B" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
    expect(screen.getByRole("tab", { name: "B" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("Container / states", () => {
  it("applies the max width", () => {
    render(<Container data-testid="c" width={1183} />);
    expect(screen.getByTestId("c")).toHaveStyle({ maxWidth: "1183px" });
  });

  it("renders error and empty states", async () => {
    const onRetry = vi.fn();
    render(
      <>
        <ErrorMessage message="Nope" onRetry={onRetry} />
        <EmptyState>Nothing</EmptyState>
      </>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByText("Nope")).toBeInTheDocument();
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });

  it("renders the default error message without retry", () => {
    render(<ErrorMessage />);
    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
