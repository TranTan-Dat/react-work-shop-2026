import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import type { CheckoutPayload } from "../../../types/checkout";
import { PaymentMethod } from "./payment-method";

function Harness() {
  const form = useForm<CheckoutPayload>({
    defaultValues: { paymentMethod: "bank-transfer" } as Partial<CheckoutPayload>
  });
  return <PaymentMethod register={form.register} watch={form.watch} />;
}

describe("PaymentMethod", () => {
  it("shows the bank transfer description by default", () => {
    render(<Harness />);
    expect(screen.getByText(/Make your payment directly into our bank account/)).toBeInTheDocument();
  });

  it("hides the description after switching to another method", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("radio", { name: "Cash On Delivery" }));
    expect(
      screen.queryByText(/Make your payment directly into our bank account/)
    ).not.toBeInTheDocument();
  });

  it("renders all three payment options", () => {
    render(<Harness />);
    expect(screen.getByRole("radio", { name: "Direct Bank Transfer" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Check Payment" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Cash On Delivery" })).toBeInTheDocument();
  });
});
