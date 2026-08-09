import type { UseFormRegister, UseFormWatch } from "react-hook-form";
import type { CheckoutPayload, PaymentMethod as PaymentMethodValue } from "../../../types/checkout";

const PAYMENT_METHODS: {
  value: PaymentMethodValue;
  label: string;
  description?: string;
}[] = [
  {
    value: "bank-transfer",
    label: "Direct Bank Transfer",
    description:
      "Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account."
  },
  { value: "check-payment", label: "Check Payment" },
  { value: "cash-on-delivery", label: "Cash On Delivery" }
];

type PaymentMethodProps = {
  register: UseFormRegister<CheckoutPayload>;
  watch: UseFormWatch<CheckoutPayload>;
};

export function PaymentMethod({ register, watch }: PaymentMethodProps) {
  const selected = watch("paymentMethod");

  return (
    <div className="grid gap-4 py-8">
      {PAYMENT_METHODS.map((method) => (
        <div key={method.value} className="grid gap-2">
          <label className="flex items-center gap-3 font-medium">
            <input type="radio" value={method.value} {...register("paymentMethod")} />
            {method.label}
          </label>
          {method.description && selected === method.value ? (
            <p className="pl-7 leading-relaxed text-muted">{method.description}</p>
          ) : null}
        </div>
      ))}
      <p className="mt-4 text-sm text-muted">
        Your personal data will be used to support your experience throughout this website, to
        manage access to your account, and for other purposes described in our{" "}
        <strong>privacy policy</strong>.
      </p>
    </div>
  );
}
