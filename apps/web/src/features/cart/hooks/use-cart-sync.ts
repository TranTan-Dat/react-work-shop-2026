import { useMutation } from "@tanstack/react-query";
import { deleteCartRemove, patchCartUpdate, postCartAdd } from "../../../api/cart";

// The mock cart endpoints (dummyjson custom-response) always return one fixed,
// canned cart regardless of what is posted to them. They're still called here so
// the app demonstrates real TanStack Query + http-client mutations end-to-end, but
// their response is intentionally discarded. The Zustand cart store
// (stores/cart-store.ts) is the actual source of truth for what's in the cart.
export function useCartSync() {
  const addMutation = useMutation({ mutationFn: postCartAdd });
  const updateMutation = useMutation({ mutationFn: patchCartUpdate });
  const removeMutation = useMutation({ mutationFn: deleteCartRemove });

  return {
    syncAdd: (productId: number, quantity: number) => {
      addMutation.mutate({ productId, quantity });
    },
    syncUpdate: (itemId: string, quantity: number) => {
      updateMutation.mutate({ itemId, quantity });
    },
    syncRemove: (itemId: string) => {
      removeMutation.mutate({ itemId });
    }
  };
}
