import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import type { CheckoutPayload } from "../../../types/checkout";
import { BillingForm } from "./billing-form";

function Harness() {
  const form = useForm<CheckoutPayload>({
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      country: "",
      streetAddress: "",
      city: "",
      province: "",
      zip: "",
      phone: "",
      email: "",
      additionalInformation: "",
      paymentMethod: "bank-transfer"
    }
  });

  return (
    <form noValidate onSubmit={form.handleSubmit(() => {})}>
      <BillingForm errors={form.formState.errors} register={form.register} />
      <button type="submit">Submit</button>
    </form>
  );
}

describe("BillingForm", () => {
  it("renders the expected fields", () => {
    render(<Harness />);
    expect(screen.getByLabelText("First Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Last Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  });

  it("shows validation errors for required fields on submit", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("First name is required")).toBeInTheDocument();
    expect(screen.getByText("Country is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
  });

  it("validates the email format", async () => {
    render(<Harness />);
    await userEvent.type(screen.getByLabelText("Email address"), "not-an-email");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Enter a valid email address")).toBeInTheDocument();
  });
});
