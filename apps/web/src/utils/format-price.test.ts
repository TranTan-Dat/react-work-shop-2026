import { describe, expect, it } from "vitest";
import { formatPrice, getDiscountPercent } from "./format-price";

describe("formatPrice", () => {
  it("formats rupiah with dot separators", () => {
    expect(formatPrice(25000000)).toBe("Rp 25.000.000");
    expect(formatPrice(500)).toBe("Rp 500");
  });
});

describe("getDiscountPercent", () => {
  it("rounds the discount", () => {
    expect(getDiscountPercent(7000000, 14000000)).toBe(50);
    expect(getDiscountPercent(2500000, 3500000)).toBe(29);
  });

  it("returns 0 without a higher original price", () => {
    expect(getDiscountPercent(100)).toBe(0);
    expect(getDiscountPercent(100, 100)).toBe(0);
    expect(getDiscountPercent(100, 50)).toBe(0);
  });
});
