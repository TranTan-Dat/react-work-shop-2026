import { endpoints } from "../../../app/config";
import { http } from "../../../lib/http";
import type { CartItem } from "../../cart/types";
import type { CheckoutValues } from "../schemas/checkout.schema";

export type CheckoutPayload = { customer: CheckoutValues; items: Array<Pick<CartItem, "productId" | "quantity">>; total: number };

export function postCheckout(payload: CheckoutPayload) {
  return http.post<unknown, CheckoutPayload>(endpoints.checkout, payload);
}
