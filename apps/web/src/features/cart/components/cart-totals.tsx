import type { ReactNode } from "react";
import { formatPrice } from "../../../utils/format-price";

export function CartTotals({ subtotal, children }: { subtotal: number; children?: ReactNode }) {
  return (
    <section aria-label="Cart totals" className="bg-beige px-6 pb-16 pt-4 text-center sm:px-[56px]">
      <h2 className="text-[32px] font-semibold leading-[48px]">Cart Totals</h2>
      <dl className="mt-[51px] grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-[31px] text-left">
        <dt className="font-medium">Subtotal</dt>
        <dd className="whitespace-nowrap text-right text-subtle">{formatPrice(subtotal)}</dd>
        <dt className="font-medium">Total</dt>
        <dd className="whitespace-nowrap text-right text-xl font-medium text-brand">{formatPrice(subtotal)}</dd>
      </dl>
      <div className="mt-[42px]">{children}</div>
    </section>
  );
}
