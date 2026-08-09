import { dummyJsonClient } from "../services/dummyjson-client";
import type { CheckoutPayload, CheckoutResponse } from "../types/checkout";

const CHECKOUT_PATH = "/c/2bf1-c646-4b04-b713";

export function postCheckout(payload: CheckoutPayload): Promise<CheckoutResponse> {
  return dummyJsonClient.post<CheckoutResponse>(CHECKOUT_PATH, payload);
}
