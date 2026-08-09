import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { RoomInspiration } from "./room-inspiration";

describe("RoomInspiration", () => {
  it("renders the heading and Explore More link to /shop", () => {
    render(
      <MemoryRouter>
        <RoomInspiration />
      </MemoryRouter>
    );
    expect(screen.getByText("50+ Beautiful rooms inspiration")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore More" })).toHaveAttribute("href", "/shop");
  });
});
