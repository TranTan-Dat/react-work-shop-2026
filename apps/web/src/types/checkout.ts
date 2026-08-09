export type PaymentMethod = "bank-transfer" | "check-payment" | "cash-on-delivery";

export type CheckoutPayload = {
  firstName: string;
  lastName: string;
  companyName?: string;
  country: string;
  streetAddress: string;
  city: string;
  province: string;
  zip: string;
  phone: string;
  email: string;
  additionalInformation?: string;
  paymentMethod: PaymentMethod;
};

export type CheckoutResponse = {
  success: boolean;
  orderId: string;
  status: string;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
};
