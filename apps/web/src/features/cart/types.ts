export type CartItem = {
  id: string;
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type CartResponse = {
  items: Array<CartItem & { subtotal: number }>;
};
