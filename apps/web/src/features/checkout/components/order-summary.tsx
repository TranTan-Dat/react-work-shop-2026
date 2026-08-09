import { formatCurrency } from "../../../lib/format-currency";
import type { CartItem } from "../../../stores/cart-store";

type OrderSummaryProps = {
  items: CartItem[];
  subtotal: number;
};

export function OrderSummary({ items, subtotal }: OrderSummaryProps) {
  return (
    <div className="grid gap-4 border-b border-line pb-8">
      <div className="flex justify-between text-2xl font-medium">
        <span>Product</span>
        <span>Subtotal</span>
      </div>
      {items.map((item) => (
        <div key={item.productId} className="flex justify-between">
          <span className="text-muted">
            {item.name} <span className="font-medium text-black">x {item.quantity}</span>
          </span>
          <span>{formatCurrency(item.price * item.quantity)}</span>
        </div>
      ))}
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex items-center justify-between">
        <span>Total</span>
        <span className="text-2xl font-bold text-brand">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  );
}
