const formatter = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

/** Formats a rupiah amount, e.g. 25000000 -> "Rp 25.000.000". */
export function formatPrice(amount: number): string {
  return `Rp ${formatter.format(amount)}`;
}

/** Returns the discount percentage (rounded) or 0 when there is no discount. */
export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) {
    return 0;
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
