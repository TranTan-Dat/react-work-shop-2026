import { apiLabelAliases, specSections, specsByProductId } from "./spec-data";

export type CompareRow = { label: string; values: string[] };
export type CompareSection = { title: string; rows: CompareRow[] };

/**
 * Builds the Figma spec sheet: for every design row, the API value (by column index) wins,
 * then the supplemental design data for that product, then "—".
 */
export function buildSections(apiRows: CompareRow[], productIds: number[]): CompareSection[] {
  const fromApi = new Map<string, string[]>();
  for (const row of apiRows) {
    fromApi.set(apiLabelAliases[row.label] ?? row.label, row.values);
  }

  const known = new Set(specSections.flatMap((section) => section.labels));
  const extra = [...fromApi.keys()].filter((label) => !known.has(label));

  const sections = specSections.map((section, index) => ({
    title: section.title,
    labels: index === 0 ? [...section.labels, ...extra] : section.labels,
  }));

  return sections.map((section) => ({
    title: section.title,
    rows: section.labels.map((label) => ({
      label,
      values: productIds.map((id, column) => fromApi.get(label)?.[column] ?? specsByProductId[id]?.[label] ?? "—"),
    })),
  }));
}
