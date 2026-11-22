import { describe, expect, it } from "vitest";
import { buildSections } from "./utils";

describe("buildSections", () => {
  it("returns the four design sections in order", () => {
    expect(buildSections([], [1]).map((section) => section.title)).toEqual(["General", "Product", "Dimensions", "Warranty"]);
  });

  it("prefers API values, then design data, then a dash", () => {
    const sections = buildSections([{ label: "Width", values: ["224 cm"] }], [1, 99]);
    const dimensions = sections.find((section) => section.title === "Dimensions")!;

    expect(dimensions.rows.find((row) => row.label === "Width")?.values).toEqual(["224 cm", "—"]);
    expect(dimensions.rows.find((row) => row.label === "Height")?.values).toEqual(["76 cm", "—"]);
  });

  it("maps API labels onto design labels and keeps unknown rows in General", () => {
    const sections = buildSections(
      [
        { label: "Warranty", values: ["2 years"] },
        { label: "Best for", values: ["Indoor"] },
      ],
      [2],
    );

    expect(sections.find((s) => s.title === "Warranty")?.rows[0]).toEqual({ label: "Warranty Summary", values: ["2 years"] });
    expect(sections[0]?.rows.at(-1)).toEqual({ label: "Best for", values: ["Indoor"] });
  });
});
