import { dummyJsonClient } from "../services/dummyjson-client";
import type { CartApiResponse, CartMutationResponse } from "../types/cart";

const CART_PATH = "/c/4758-8939-498e-a12c";
const CART_ADD_PATH = "/c/0bd3-1de3-4e85-92fb";
const CART_UPDATE_PATH = "/c/05e7-d03f-434a-960f";
const CART_REMOVE_PATH = "/c/dc1d-e752-4dc6-b4f7";

export function getCart(): Promise<CartApiResponse> {
  return dummyJsonClient.get<CartApiResponse>(CART_PATH);
}

export function postCartAdd(payload: {
  productId: number;
  quantity: number;
}): Promise<CartMutationResponse> {
  return dummyJsonClient.post<CartMutationResponse>(CART_ADD_PATH, payload);
}

export function patchCartUpdate(payload: {
  itemId: string;
  quantity: number;
}): Promise<CartMutationResponse> {
  return dummyJsonClient.patch<CartMutationResponse>(CART_UPDATE_PATH, payload);
}

export function deleteCartRemove(payload: { itemId: string }): Promise<CartMutationResponse> {
  return dummyJsonClient.delete<CartMutationResponse>(CART_REMOVE_PATH, { data: payload });
}
