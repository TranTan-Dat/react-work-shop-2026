export type CartLine = {
  id: string;
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  subtotal: number;
};

export type CartApiResponse = {
  items: CartLine[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
};

export type CartMutationResponse = {
  success: boolean;
  message: string;
  cart: CartApiResponse;
};
