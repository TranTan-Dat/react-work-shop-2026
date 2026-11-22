import { describe, expect, it } from "vitest";
import { checkoutDefaults, checkoutSchema } from "./checkout.schema";

const valid = {
  ...checkoutDefaults,
  firstName: "Ada",
  lastName: "Lovelace",
  street: "1 Main St",
  city: "Colombo",
  zip: "10100",
  phone: "+94 77 123 4567",
  email: "ada@example.com",
};

describe("checkoutSchema", () => {
  it("accepts valid input", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects missing required fields", () => {
    const result = checkoutSchema.safeParse(checkoutDefaults);
    expect(result.success).toBe(false);
  });

  it.each([
    ["email", "nope"],
    ["phone", "abc"],
    ["zip", "!"],
  ])("rejects invalid %s", (field, value) => {
    expect(checkoutSchema.safeParse({ ...valid, [field]: value }).success).toBe(false);
  });

  it("rejects an unknown payment method", () => {
    expect(checkoutSchema.safeParse({ ...valid, payment: "bitcoin" }).success).toBe(false);
  });
});
