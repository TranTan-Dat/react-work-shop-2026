import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { postCheckout } from "../api/checkout";
import { useCartStore } from "../stores/cart-store";
import { CheckoutPage } from "./checkout-page";

vi.mock("../api/checkout", () => ({
  postCheckout: vi.fn()
}));

function renderCheckout() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <CheckoutPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [], hasSeededFromServer: false });
});

describe("CheckoutPage", () => {
  it("disables Place order when the cart is empty", () => {
    renderCheckout();
    expect(screen.getByRole("button", { name: "Place order" })).toBeDisabled();
  });

  it("submits the checkout form and shows an order confirmation", async () => {
    useCartStore.getState().addItem(
      { productId: 1, slug: "asgaard-sofa", name: "Asgaard Sofa", image: "/x.png", price: 25000000 },
      1
    );
    vi.mocked(postCheckout).mockResolvedValue({
      success: true,
      orderId: "ORD-1",
      status: "confirmed",
      subtotal: 25000000,
      shipping: 0,
      tax: 0,
      discount: 0,
      total: 25000000
    });

    renderCheckout();

    await userEvent.type(screen.getByLabelText("First Name"), "Ada");
    await userEvent.type(screen.getByLabelText("Last Name"), "Lovelace");
    await userEvent.selectOptions(screen.getByLabelText("Country / Region"), "vietnam");
    await userEvent.type(screen.getByLabelText("Street address"), "1 Main St");
    await userEvent.type(screen.getByLabelText("Town / City"), "Hanoi");
    await userEvent.type(screen.getByLabelText("ZIP code"), "10000");
    await userEvent.type(screen.getByLabelText("Phone"), "0900000000");
    await userEvent.type(screen.getByLabelText("Email address"), "ada@example.com");

    await userEvent.click(screen.getByRole("button", { name: "Place order" }));

    await waitFor(() => expect(postCheckout).toHaveBeenCalled());
    expect(await screen.findByText("Thank you for your order!")).toBeInTheDocument();
    expect(screen.getByText(/ORD-1/)).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([]);
  }, 15000);
});
