import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { BrowseTheRange } from "./browse-the-range";

describe("BrowseTheRange", () => {
  it("renders the three category links pointing to /shop", () => {
    render(
      <MemoryRouter>
        <BrowseTheRange />
      </MemoryRouter>
    );
    expect(screen.getByText("Dining")).toBeInTheDocument();
    expect(screen.getByText("Living")).toBeInTheDocument();
    expect(screen.getByText("Bedroom")).toBeInTheDocument();
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/shop");
    }
  });
});
