import { beforeEach, describe, expect, it } from "vitest";
import { useWishlistStore } from "./wishlist-store";

beforeEach(() => useWishlistStore.setState({ ids: [] }));

describe("wishlist store", () => {
  it("toggles ids on and off", () => {
    useWishlistStore.getState().toggle(3);
    expect(useWishlistStore.getState().has(3)).toBe(true);

    useWishlistStore.getState().toggle(3);
    expect(useWishlistStore.getState().has(3)).toBe(false);
  });
});
