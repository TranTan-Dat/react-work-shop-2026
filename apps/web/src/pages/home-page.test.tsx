import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderApp } from "../test/render";

describe("HomePage", () => {
  it("renders the hero, ranges and products", async () => {
    renderApp("/");

    expect(screen.getByRole("heading", { name: "Discover Our New Collection" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Browse The Range" })).toBeInTheDocument();
    expect(await screen.findByText("Asgaard Sofa", { selector: "h3 a" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Show More" })).toHaveAttribute("href", "/shop");
    expect(screen.getByRole("heading", { name: "#FuniroFurniture" })).toBeInTheDocument();
  });

  it("moves the inspiration slider", async () => {
    renderApp("/");
    const user = userEvent.setup();

    expect(screen.getByText("Inner Peace")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("Gather Around")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Show slide 1" }));
    expect(screen.getByText("Inner Peace")).toBeInTheDocument();
  });
});
