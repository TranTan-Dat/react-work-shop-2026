export type CompareItem = { id: number; slug: string; name: string; image: string; price: number };

export type CompareResponse = {
  productIds: number[];
  items: CompareItem[];
  comparisonRows: Array<{ label: string; values: string[] }>;
};
