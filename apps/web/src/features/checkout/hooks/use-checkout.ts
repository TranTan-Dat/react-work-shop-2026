import { useMutation } from "@tanstack/react-query";
import { postCheckout, type CheckoutPayload } from "../api/checkout-api";

export function useCheckout() {
  return useMutation({
    mutationFn: (payload: CheckoutPayload) => postCheckout(payload),
  });
}
