import { QuantityStepper } from "../../../components/quantity-stepper";
import { formatCurrency } from "../../../lib/format-currency";
import type { CartItem } from "../../../stores/cart-store";

type CartTableProps = {
  items: CartItem[];
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
};

export function CartTable({ items, onQuantityChange, onRemove }: CartTableProps) {
  if (items.length === 0) {
    return (
      <div className="grid place-items-center gap-4 py-20 text-center">
        <p className="text-lg text-muted">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <>
      {/* Card layout for narrow viewports — the table below needs more width than
          a phone screen offers, even with horizontal scroll. */}
      <div className="grid gap-6 md:hidden">
        {items.map((item) => (
          <div key={item.productId} className="flex gap-4 border-b border-line pb-6">
            <img
              alt={item.name}
              className="h-24 w-24 shrink-0 rounded-[10px] bg-beige object-cover"
              decoding="async"
              loading="lazy"
              src={item.image}
            />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <span className="font-medium text-dark">{item.name}</span>
                <button
                  aria-label={`Remove ${item.name}`}
                  className="text-brand"
                  type="button"
                  onClick={() => onRemove(item.productId)}
                >
                  <TrashIcon />
                </button>
              </div>
              <span className="text-sm text-muted">{formatCurrency(item.price)}</span>
              <div className="flex items-center justify-between gap-2">
                <QuantityStepper
                  className="h-10 px-3"
                  value={item.quantity}
                  onChange={(quantity) => onQuantityChange(item.productId, quantity)}
                />
                <span className="font-medium text-dark">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px]">
          <thead className="bg-beige">
            <tr>
              <th className="px-6 py-4 text-left">Product</th>
              <th className="px-6 py-4 text-left">Price</th>
              <th className="px-6 py-4 text-left">Quantity</th>
              <th className="px-6 py-4 text-left">Subtotal</th>
              <th className="px-6 py-4 text-left" />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.productId} className="border-b border-line">
                <td className="px-6 py-8">
                  <div className="flex items-center gap-8">
                    <img
                      alt={item.name}
                      className="h-[105px] w-[105px] rounded-[10px] bg-beige object-cover"
                      decoding="async"
                      loading="lazy"
                      src={item.image}
                    />
                    <span className="text-muted">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-8 text-muted">{formatCurrency(item.price)}</td>
                <td className="px-6 py-8">
                  <QuantityStepper
                    value={item.quantity}
                    onChange={(quantity) => onQuantityChange(item.productId, quantity)}
                  />
                </td>
                <td className="px-6 py-8 font-medium text-dark">
                  {formatCurrency(item.price * item.quantity)}
                </td>
                <td className="px-6 py-8">
                  <button
                    aria-label={`Remove ${item.name}`}
                    className="text-brand"
                    type="button"
                    onClick={() => onRemove(item.productId)}
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function TrashIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M4 7h16" />
      <path d="M6 7v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}
