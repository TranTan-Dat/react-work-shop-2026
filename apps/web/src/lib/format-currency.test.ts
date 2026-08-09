import { describe, expect, it } from "vitest";
import { formatCurrency, parseCurrency } from "./format-currency";

describe("formatCurrency", () => {
  it("formats an amount with Rp prefix and dot thousands separators", () => {
    expect(formatCurrency(25000000)).toBe("Rp 25.000.000");
  });

  it("formats small amounts without separators", () => {
    expect(formatCurrency(500)).toBe("Rp 500");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("Rp 0");
  });
});

describe("parseCurrency", () => {
  it("parses a formatted currency string back to a number", () => {
    expect(parseCurrency("Rp 25.000.000")).toBe(25000000);
  });

  it("round-trips with formatCurrency", () => {
    expect(parseCurrency(formatCurrency(7000000))).toBe(7000000);
  });

  it("returns 0 for a string with no digits", () => {
    expect(parseCurrency("no digits here")).toBe(0);
  });
});
