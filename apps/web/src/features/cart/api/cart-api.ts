import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { CartItem, CartResponse } from "../types";

export function getCart() {
  return http.get<CartResponse>(endpoints.cart);
}

// The mock endpoints are stateless; these calls mirror what a real backend would receive.
export function postCartAdd(item: Pick<CartItem, "productId" | "quantity">) {
  return http.post<unknown>(endpoints.cartAdd, item);
}

export function patchCartItem(item: Pick<CartItem, "id" | "quantity">) {
  return http.patch<unknown>(endpoints.cartUpdate, item);
}

// The mock DELETE endpoint rejects query strings (404), so the item id stays client-side.
export function deleteCartItem() {
  return http.delete<unknown>(endpoints.cartRemove);
}
