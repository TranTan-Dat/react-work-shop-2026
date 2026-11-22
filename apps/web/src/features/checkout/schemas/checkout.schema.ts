import { z } from "zod";

export const countries = ["Sri Lanka", "Indonesia", "Vietnam", "United States"] as const;
export const provinces = ["Western Province", "Central Province", "Southern Province"] as const;
export const paymentMethods = ["bank-transfer", "cash-on-delivery"] as const;

export const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  company: z.string().trim().optional(),
  country: z.string().min(1, "Country is required"),
  street: z.string().trim().min(1, "Street address is required"),
  city: z.string().trim().min(1, "Town / City is required"),
  province: z.string().min(1, "Province is required"),
  zip: z
    .string()
    .trim()
    .regex(/^[0-9A-Za-z -]{3,10}$/, "Enter a valid ZIP code"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  notes: z.string().trim().optional(),
  payment: z.enum(paymentMethods),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const checkoutDefaults: CheckoutValues = {
  firstName: "",
  lastName: "",
  company: "",
  country: countries[0],
  street: "",
  city: "",
  province: provinces[0],
  zip: "",
  phone: "",
  email: "",
  notes: "",
  payment: "bank-transfer",
};
