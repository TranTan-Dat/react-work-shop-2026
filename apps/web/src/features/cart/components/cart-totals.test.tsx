import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { CartTotals } from "./cart-totals";

describe("CartTotals", () => {
  it("renders the subtotal and total, and a checkout link", () => {
    render(
      <MemoryRouter>
        <CartTotals subtotal={46400000} />
      </MemoryRouter>
    );
    expect(screen.getAllByText("Rp 46.400.000")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Check Out" })).toHaveAttribute("href", "/checkout");
  });
});
