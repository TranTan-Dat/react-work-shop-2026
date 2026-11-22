import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderApp } from "../test/render";

describe("ShopPage", () => {
  it("lists products with a results summary", async () => {
    renderApp("/shop");

    expect(await screen.findByText("Asgaard Sofa", { selector: "h3 a" })).toBeInTheDocument();
    expect(screen.getByText("Showing 1–6 of 6 results")).toBeInTheDocument();
  });

  it("paginates client side and keeps the page in the URL", async () => {
    const { router } = renderApp("/shop?size=4");
    const user = userEvent.setup();

    expect(await screen.findByText("Showing 1–4 of 6 results")).toBeInTheDocument();
    expect(screen.queryByText("Maya Three Seater")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Page 2" }));

    expect(await screen.findByText("Showing 5–6 of 6 results")).toBeInTheDocument();
    expect(screen.getByText("Maya Three Seater", { selector: "h3 a" })).toBeInTheDocument();
    expect(router.state.location.search).toContain("page=2");

    await user.click(screen.getByRole("button", { name: "Page 1" }));
    await waitFor(() => expect(router.state.location.search).not.toContain("page="));
  });

  it("changes page size and resets to page 1", async () => {
    renderApp("/shop?size=4&page=2");
    const user = userEvent.setup();

    await screen.findByText("Showing 5–6 of 6 results");
    await user.selectOptions(screen.getByLabelText("Show"), "8");

    expect(await screen.findByText("Showing 1–6 of 6 results")).toBeInTheDocument();
  });

  it("sorts by price", async () => {
    renderApp("/shop");
    const user = userEvent.setup();

    await screen.findByText("Showing 1–6 of 6 results");
    await user.selectOptions(screen.getByLabelText("Short by"), "price-desc");

    const names = await screen.findAllByRole("heading", { level: 3 });
    expect(within(names[0]!).getByRole("link")).toHaveTextContent("Outdoor Sofa Set");
  });

  it("filters by category", async () => {
    renderApp("/shop");
    const user = userEvent.setup();

    await screen.findByText("Showing 1–6 of 6 results");
    await user.selectOptions(await screen.findByLabelText("Filter by category"), "outdoor");

    expect(await screen.findByText("Showing 1–3 of 3 results")).toBeInTheDocument();
  });

  it("shows an empty state for unknown categories", async () => {
    renderApp("/shop?category=nope");
    expect(await screen.findByText("No products found.")).toBeInTheDocument();
  });

  it("shows an error with retry when loading fails", async () => {
    const { http } = await import("../lib/http");
    const { vi } = await import("vitest");
    vi.mocked(http.get).mockRejectedValue(new Error("boom"));

    renderApp("/shop");

    expect(await screen.findByText("Unable to load products.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });

  it("adds a product to the cart from the card", async () => {
    renderApp("/shop");
    const user = userEvent.setup();

    const [first] = await screen.findAllByRole("button", { name: "Add to cart" });
    await user.click(first!);

    expect(await screen.findByRole("dialog", { name: "Shopping cart" })).toBeInTheDocument();
    expect(screen.getAllByText("Asgaard Sofa").length).toBeGreaterThan(0);
  });
});
