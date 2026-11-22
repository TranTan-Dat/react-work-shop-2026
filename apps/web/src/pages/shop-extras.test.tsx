import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useWishlistStore } from "../features/wishlist/stores/wishlist-store";
import { renderApp } from "../test/render";

describe("Shop extras", () => {
  it("switches between grid and list view via the URL", async () => {
    const { router } = renderApp("/shop");
    const user = userEvent.setup();

    await screen.findByText("Showing 1–6 of 6 results");
    expect(screen.getByRole("button", { name: "Grid view" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "List view" }));
    expect(router.state.location.search).toContain("view=list");
    expect(screen.getByRole("button", { name: "List view" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Grid view" }));
    expect(router.state.location.search).not.toContain("view=");
  });

  it("filters by search term and clears it", async () => {
    renderApp("/shop?q=maya");
    const user = userEvent.setup();

    expect(await screen.findByText("Showing 1–1 of 1 results")).toBeInTheDocument();
    expect(screen.getByText(/Results for/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(await screen.findByText("Showing 1–6 of 6 results")).toBeInTheDocument();
  });

  it("searches from the header", async () => {
    const { router } = renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Search" }));
    await user.type(screen.getByLabelText("Search products"), "cloud{Enter}");

    await waitFor(() => expect(router.state.location.pathname).toBe("/shop"));
    expect(router.state.location.search).toBe("?q=cloud");
    expect(await screen.findByText("Showing 1–2 of 2 results")).toBeInTheDocument();
    expect(screen.queryByLabelText("Search products")).not.toBeInTheDocument();
  });

  it("an empty header search goes to the plain shop", async () => {
    const { router } = renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Search" }));
    await user.type(screen.getByLabelText("Search products"), "{Enter}");

    await waitFor(() => expect(router.state.location.pathname).toBe("/shop"));
    expect(router.state.location.search).toBe("");
  });

  it("likes a product and shows the wishlist count", async () => {
    useWishlistStore.setState({ ids: [] });
    renderApp("/shop");
    const user = userEvent.setup();

    const [like] = await screen.findAllByRole("button", { name: "Like" });
    await user.click(like!);

    expect(useWishlistStore.getState().ids).toEqual([1]);
    expect(screen.getByRole("button", { name: "Wishlist, 1 items" })).toBeInTheDocument();

    await user.click(like!);
    expect(useWishlistStore.getState().ids).toEqual([]);
  });

  it("copies the product link when sharing", async () => {
    renderApp("/shop");
    const user = userEvent.setup();
    // user-event installs its own clipboard stub in setup(), so spy on it afterwards.
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });

    const [share] = await screen.findAllByRole("button", { name: "Share" });
    await user.click(share!);

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(expect.stringContaining("/shop/asgaard-sofa")));
    expect(await screen.findByText("Copied!")).toBeInTheDocument();
  });

  it("uses the native share sheet when available", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    renderApp("/shop");
    const user = userEvent.setup();

    const [button] = await screen.findAllByRole("button", { name: "Share" });
    await user.click(button!);

    await waitFor(() => expect(share).toHaveBeenCalled());
    Object.defineProperty(navigator, "share", { value: undefined, configurable: true });
  });
});
