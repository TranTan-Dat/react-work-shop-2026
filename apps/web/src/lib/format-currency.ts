const formatter = new Intl.NumberFormat("id-ID", {
  style: "decimal",
  maximumFractionDigits: 0
});

export function formatCurrency(amount: number): string {
  return `Rp ${formatter.format(amount)}`;
}

export function parseCurrency(text: string): number {
  const digitsOnly = text.replace(/[^0-9]/g, "");
  return Number(digitsOnly) || 0;
}
