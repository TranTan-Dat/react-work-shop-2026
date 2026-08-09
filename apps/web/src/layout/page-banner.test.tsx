import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { PageBanner } from "./page-banner";

describe("PageBanner", () => {
  it("renders the title and a Home breadcrumb link", () => {
    render(
      <MemoryRouter>
        <PageBanner backgroundImage="/images/common/common-10.jpg" title="Shop" />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: "Shop" })).toBeInTheDocument();
    expect(screen.getByText("Home")).toHaveAttribute("href", "/");
  });

  it("uses a custom breadcrumb label when provided", () => {
    render(
      <MemoryRouter>
        <PageBanner backgroundImage="/x.jpg" breadcrumb="Asgaard Sofa" title="Asgaard Sofa" />
      </MemoryRouter>
    );
    expect(screen.getAllByText("Asgaard Sofa").length).toBeGreaterThan(0);
  });
});
