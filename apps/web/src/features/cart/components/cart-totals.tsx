import { Link } from "react-router";
import { formatCurrency } from "../../../lib/format-currency";

type CartTotalsProps = {
  subtotal: number;
};

export function CartTotals({ subtotal }: CartTotalsProps) {
  return (
    <aside className="bg-beige px-12 py-8">
      <h2 className="mb-14 text-center text-[32px] font-semibold">Cart Totals</h2>
      <div className="grid gap-8">
        <div className="flex justify-between">
          <span className="font-medium">Subtotal</span>
          <span className="text-muted">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Total</span>
          <span className="text-xl font-medium text-brand">{formatCurrency(subtotal)}</span>
        </div>
      </div>
      <Link
        className="mx-auto mt-14 flex w-fit rounded-[15px] border border-black px-14 py-3 text-xl hover:bg-black hover:text-white"
        to="/checkout"
      >
        Check Out
      </Link>
    </aside>
  );
}
