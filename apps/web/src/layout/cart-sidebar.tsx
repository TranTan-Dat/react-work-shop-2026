import { useEffect } from "react";
import { Link } from "react-router";
import { routes } from "../app/config";
import { CloseIcon, TrashIcon } from "../components/icons";
import { useCart, useRemoveCartItem } from "../features/cart/hooks/use-cart";
import { useCartStore } from "../features/cart/stores/cart-store";
import { formatPrice } from "../utils/format-price";

export function CartSidebar() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const { items, subtotal } = useCart();
  const remove = useRemoveCartItem();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label="Shopping cart" aria-modal="true">
      <button aria-label="Close cart" className="absolute inset-0 bg-black/40" onClick={closeCart} type="button" />
      <aside className="relative flex h-full w-full max-w-[417px] flex-col bg-white px-[30px] py-7 shadow-[0_4px_14px_1px_rgba(0,0,0,0.16)]">
        <div className="flex items-center justify-between border-b border-line pb-6">
          <h2 className="text-2xl font-semibold">Shopping Cart</h2>
          <button aria-label="Close cart" className="text-subtle hover:text-black" onClick={closeCart} type="button">
            <CloseIcon height={22} width={22} />
          </button>
        </div>

        <ul className="mt-9 flex-1 space-y-5 overflow-y-auto">
          {items.length === 0 ? <li className="text-subtle">Your cart is empty.</li> : null}
          {items.map((item) => (
            <li className="flex items-center gap-8" key={item.id}>
              <img alt={item.name} className="h-[105px] w-[105px] shrink-0 rounded-[10px] bg-brand/20 object-contain" src={item.image} />
              <div className="min-w-0 flex-1">
                <p className="truncate">{item.name}</p>
                <p className="mt-2 flex gap-5 text-xs">
                  <span className="text-base font-light">{item.quantity}</span>
                  <span className="mt-0.5 font-light">X</span>
                  <span className="mt-0.5 font-medium text-brand">{formatPrice(item.price)}</span>
                </p>
              </div>
              <button
                aria-label={`Remove ${item.name}`}
                className="text-subtle hover:text-danger"
                onClick={() => remove.mutate(item.id)}
                type="button"
              >
                <TrashIcon height={20} width={20} />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-6">
          <p className="mb-8 flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-brand">{formatPrice(subtotal)}</span>
          </p>
          <div className="flex gap-3.5 text-xs">
            <Link className="rounded-full border border-black px-[30px] py-1.5" onClick={closeCart} to={routes.cart}>
              Cart
            </Link>
            <Link className="rounded-full border border-black px-[30px] py-1.5" onClick={closeCart} to={routes.checkout}>
              Checkout
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
