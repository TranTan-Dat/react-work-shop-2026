import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SelectField, TextAreaField, TextField } from "../../../components/form-fields";
import { useCart } from "../../cart/hooks/use-cart";
import { useCartStore } from "../../cart/stores/cart-store";
import { formatPrice } from "../../../utils/format-price";
import { useCheckout } from "../hooks/use-checkout";
import {
  checkoutDefaults,
  checkoutSchema,
  countries,
  provinces,
  type CheckoutValues,
} from "../schemas/checkout.schema";

export function CheckoutForm({ onSuccess }: { onSuccess: () => void }) {
  const { items, subtotal } = useCart();
  const clear = useCartStore((state) => state.clear);
  const checkout = useCheckout();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: checkoutDefaults,
  });
  const payment = watch("payment");

  const submit = handleSubmit((values) =>
    checkout.mutate(
      {
        customer: values,
        items: items.map(({ productId, quantity }) => ({ productId, quantity })),
        total: subtotal,
      },
      {
        onSuccess: () => {
          onSuccess();
          clear();
        },
      },
    ),
  );

  return (
    <form
      className="grid gap-12 lg:grid-cols-[minmax(0,608px)_minmax(0,608px)] lg:justify-between"
      noValidate
      onSubmit={submit}
    >
      <section aria-labelledby="billing-title" className="lg:px-[75px]">
        <h2 className="mb-9 text-4xl font-semibold" id="billing-title">
          Billing details
        </h2>
        <div className="grid gap-9">
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField autoComplete="given-name" error={errors.firstName?.message} id="firstName" label="First Name" {...register("firstName")} />
            <TextField autoComplete="family-name" error={errors.lastName?.message} id="lastName" label="Last Name" {...register("lastName")} />
          </div>
          <TextField id="company" label="Company Name (Optional)" {...register("company")} />
          <SelectField error={errors.country?.message} id="country" label="Country / Region" options={[...countries]} {...register("country")} />
          <TextField autoComplete="street-address" error={errors.street?.message} id="street" label="Street address" {...register("street")} />
          <TextField error={errors.city?.message} id="city" label="Town / City" {...register("city")} />
          <SelectField error={errors.province?.message} id="province" label="Province" options={[...provinces]} {...register("province")} />
          <TextField error={errors.zip?.message} id="zip" label="ZIP code" {...register("zip")} />
          <TextField autoComplete="tel" error={errors.phone?.message} id="phone" label="Phone" type="tel" {...register("phone")} />
          <TextField autoComplete="email" error={errors.email?.message} id="email" label="Email address" type="email" {...register("email")} />
          <TextAreaField id="notes" placeholder="Additional information" {...register("notes")} />
        </div>
      </section>

      <section aria-labelledby="order-title" className="self-start lg:px-8 lg:pt-[87px]">
        <h2 className="sr-only" id="order-title">
          Your order
        </h2>
        <div className="flex justify-between text-2xl font-medium">
          <span>Product</span>
          <span>Subtotal</span>
        </div>
        <ul className="mt-6 grid gap-4">
          {items.map((item) => (
            <li className="flex justify-between gap-4" key={item.id}>
              <span className="text-subtle">
                {item.name} <span className="mx-2 text-xs font-medium text-black">X</span>
                <span className="text-xs font-medium text-black">{item.quantity}</span>
              </span>
              <span className="font-light">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-8 grid grid-cols-2 gap-y-[22px]">
          <dt>Subtotal</dt>
          <dd className="text-right font-light">{formatPrice(subtotal)}</dd>
          <dt>Total</dt>
          <dd className="text-right text-2xl font-bold text-brand">{formatPrice(subtotal)}</dd>
        </dl>

        <hr className="my-8 border-line" />

        <fieldset className="grid gap-4">
          <legend className="sr-only">Payment method</legend>
          <label className="flex items-center gap-4">
            <input className="h-3.5 w-3.5 accent-black" type="radio" value="bank-transfer" {...register("payment")} />
            <span className={payment === "bank-transfer" ? "" : "font-medium text-subtle"}>Direct Bank Transfer</span>
          </label>
          {payment === "bank-transfer" ? (
            <p className="text-justify font-light text-subtle">
              Make your payment directly into our bank account. Please use your Order ID as the payment reference.
              Your order will not be shipped until the funds have cleared in our account.
            </p>
          ) : null}
          <label className="flex items-center gap-4">
            <input className="h-3.5 w-3.5 accent-black" type="radio" value="cash-on-delivery" {...register("payment")} />
            <span className={payment === "cash-on-delivery" ? "" : "font-medium text-subtle"}>Cash On Delivery</span>
          </label>
        </fieldset>

        <p className="mt-6 text-justify font-light">
          Your personal data will be used to support your experience throughout this website, to manage access to your
          account, and for other purposes described in our <strong className="font-semibold">privacy policy</strong>.
        </p>

        {checkout.isError ? (
          <p className="mt-4 text-danger" role="alert">
            Unable to place the order. Please try again.
          </p>
        ) : null}

        <div className="mt-8 text-center">
          <button
            className="h-16 w-[318px] max-w-full rounded-[15px] border border-black text-xl transition-colors hover:bg-black hover:text-white disabled:opacity-60"
            disabled={checkout.isPending || items.length === 0}
            type="submit"
          >
            {checkout.isPending ? "Placing order..." : "Place order"}
          </button>
        </div>
      </section>
    </form>
  );
}
