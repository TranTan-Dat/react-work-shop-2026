import { Link } from "react-router";
import { routes } from "../app/config";
import { Container } from "../components/container";
import { EmptyState } from "../components/query-state";
import { CartTable } from "../features/cart/components/cart-table";
import { CartTotals } from "../features/cart/components/cart-totals";
import { useCart } from "../features/cart/hooks/use-cart";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

export function CartPage() {
  const { items, subtotal } = useCart();

  return (
    <>
      <PageBanner title="Cart" />
      <Container className="py-[72px]" width={1240}>
        {items.length === 0 ? (
          <div className="grid justify-items-center gap-6">
            <EmptyState>Your cart is empty.</EmptyState>
            <Link className="border border-brand px-[78px] py-3 font-semibold text-brand hover:bg-brand hover:text-white" to={routes.shop}>
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-[30px] lg:grid-cols-[minmax(0,817px)_393px] lg:justify-between">
            <CartTable items={items} />
            <CartTotals subtotal={subtotal}>
              <Link
                className="inline-flex h-[58px] w-[222px] items-center justify-center rounded-[15px] border border-black text-xl transition-colors hover:bg-black hover:text-white"
                to={routes.checkout}
              >
                Check Out
              </Link>
            </CartTotals>
          </div>
        )}
      </Container>
      <FeatureBar />
    </>
  );
}
