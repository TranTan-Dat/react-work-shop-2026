import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useCartStore } from "../features/cart/stores/cart-store";
import { renderApp } from "../test/render";

describe("AboutPage", () => {
  it("renders the story and values", () => {
    renderApp("/about");

    expect(screen.getByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
    expect(screen.getByText("Premium Material")).toBeInTheDocument();
    expect(screen.getByText("Reliable Support")).toBeInTheDocument();
  });
});

describe("NotFoundPage", () => {
  it("renders for unknown routes", () => {
    renderApp("/nope");

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });
});

describe("Layout", () => {
  it("navigates with the header and marks the active link", async () => {
    renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getAllByRole("link", { name: "About" })[0]!);

    expect(await screen.findByRole("heading", { level: 1, name: "About" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "About" })[0]).toHaveAttribute("aria-current", "page");
  });

  it("toggles the mobile menu", async () => {
    renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
  });

  it("subscribes to the newsletter", async () => {
    renderApp("/");
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Newsletter email"), "a@b.co");
    await user.click(screen.getByRole("button", { name: "Subscribe" }));

    expect(await screen.findByText("Thanks for subscribing!")).toBeInTheDocument();
  });

  it("shows the cart badge and opens/closes the sidebar", async () => {
    useCartStore.setState({
      items: [{ id: "c1", productId: 1, slug: "a", name: "Asgaard Sofa", image: "/a.png", price: 100, quantity: 3 }],
    });
    renderApp("/");
    const user = userEvent.setup();

    expect(screen.getByTestId("cart-count")).toHaveTextContent("3");

    await user.click(screen.getByRole("button", { name: /Cart, 3 items/ }));
    const dialog = screen.getByRole("dialog", { name: "Shopping cart" });
    expect(dialog).toHaveTextContent("Asgaard Sofa");
    expect(dialog).toHaveTextContent("Rp 300");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("removes items from the sidebar and links to cart/checkout", async () => {
    useCartStore.setState({
      items: [{ id: "c1", productId: 1, slug: "a", name: "Asgaard Sofa", image: "/a.png", price: 100, quantity: 1 }],
      isOpen: true,
    });
    renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Remove Asgaard Sofa" }));
    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Checkout" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes the sidebar from the backdrop", async () => {
    useCartStore.setState({ isOpen: true });
    renderApp("/");
    const user = userEvent.setup();

    await user.click(screen.getAllByRole("button", { name: "Close cart" })[0]!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
