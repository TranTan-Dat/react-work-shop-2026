import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AboutPage } from "./about-page";

describe("AboutPage", () => {
  it("renders the studio heading and the three value cards", () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );
    expect(screen.getByText("Designed around calm, useful rooms.")).toBeInTheDocument();
    expect(screen.getByText("Premium Material")).toBeInTheDocument();
    expect(screen.getByText("Room Collections")).toBeInTheDocument();
    expect(screen.getByText("Reliable Support")).toBeInTheDocument();
  });
});
