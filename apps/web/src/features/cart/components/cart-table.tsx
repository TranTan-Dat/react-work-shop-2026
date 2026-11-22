import { useState } from "react";
import { Link } from "react-router";
import { routes } from "../../../app/config";
import { TrashIcon } from "../../../components/icons";
import { formatPrice } from "../../../utils/format-price";
import { useRemoveCartItem, useUpdateCartItem } from "../hooks/use-cart";
import type { CartItem } from "../types";

function CartItemImage({ item }: { item: CartItem }) {
  return (
    <Link className="grid h-[105px] w-[105px] shrink-0 place-items-center rounded-[10px] bg-brand/20" to={routes.product(item.slug)}>
      <img alt={item.name} className="max-h-full max-w-full object-contain" src={item.image} />
    </Link>
  );
}

function QuantityInput({ item }: { item: CartItem }) {
  const update = useUpdateCartItem();
  // Keep what the user is typing locally so the field can be cleared before a new number.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <label className="inline-flex">
      <span className="sr-only">Quantity of {item.name}</span>
      <input
        className="h-8 w-14 rounded-[5px] border border-subtle text-center outline-none focus-visible:ring-2 focus-visible:ring-brand"
        max={99}
        min={1}
        onBlur={() => setDraft(null)}
        onChange={(event) => {
          setDraft(event.target.value);
          const next = Number.parseInt(event.target.value, 10);
          if (Number.isFinite(next) && next >= 1) {
            update.mutate({ id: item.id, quantity: next });
          }
        }}
        type="number"
        value={draft ?? item.quantity}
      />
    </label>
  );
}

export function CartTable({ items }: { items: CartItem[] }) {
  const remove = useRemoveCartItem();

  const removeButton = (item: CartItem) => (
    <button aria-label={`Remove ${item.name}`} className="text-brand hover:text-danger" onClick={() => remove.mutate(item.id)} type="button">
      <TrashIcon />
    </button>
  );

  return (
    <div>
      <table className="hidden w-full md:table">
        <thead>
          <tr className="h-[55px] bg-beige text-left font-medium">
            <th className="w-[105px]" />
            <th className="pl-[37px] font-medium">Product</th>
            <th className="font-medium">Price</th>
            <th className="font-medium">Quantity</th>
            <th className="font-medium">Subtotal</th>
            <th className="w-16" />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className="pt-10">
                <CartItemImage item={item} />
              </td>
              <td className="pl-[37px] pt-10 text-subtle">{item.name}</td>
              <td className="pt-10 text-subtle">{formatPrice(item.price)}</td>
              <td className="pt-10">
                <QuantityInput item={item} />
              </td>
              <td className="pt-10">{formatPrice(item.price * item.quantity)}</td>
              <td className="pt-10 text-right">{removeButton(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="grid gap-6 md:hidden">
        {items.map((item) => (
          <li className="flex gap-4 border-b border-line pb-6" key={item.id}>
            <CartItemImage item={item} />
            <div className="grid flex-1 gap-2">
              <p className="text-subtle">{item.name}</p>
              <p className="text-subtle">{formatPrice(item.price)}</p>
              <QuantityInput item={item} />
              <p>{formatPrice(item.price * item.quantity)}</p>
            </div>
            {removeButton(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}
