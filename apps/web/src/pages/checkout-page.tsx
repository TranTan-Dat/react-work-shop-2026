import { useState } from "react";
import { Link } from "react-router";
import { routes } from "../app/config";
import { Container } from "../components/container";
import { CheckoutForm } from "../features/checkout/components/checkout-form";
import { useCart } from "../features/cart/hooks/use-cart";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

export function CheckoutPage() {
  const { items } = useCart();
  const [placed, setPlaced] = useState(false);

  return (
    <>
      <PageBanner title="Checkout" />
      <Container className="py-[63px]" width={1240}>
        {placed ? (
          <div className="grid justify-items-center gap-4 py-16 text-center" role="status">
            <h2 className="text-4xl font-semibold text-brand">Thank you!</h2>
            <p className="text-xl">Your order has been placed.</p>
            <Link className="mt-4 border border-brand px-[78px] py-3 font-semibold text-brand hover:bg-brand hover:text-white" to={routes.shop}>
              Continue shopping
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="grid justify-items-center gap-6 py-16">
            <p className="text-xl text-muted">Your cart is empty.</p>
            <Link className="border border-brand px-[78px] py-3 font-semibold text-brand hover:bg-brand hover:text-white" to={routes.shop}>
              Go to shop
            </Link>
          </div>
        ) : (
          <CheckoutForm onSuccess={() => setPlaced(true)} />
        )}
      </Container>
      <FeatureBar />
    </>
  );
}
