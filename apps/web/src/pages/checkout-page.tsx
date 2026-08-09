import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { postCheckout } from "../api/checkout";
import { BillingForm } from "../features/checkout/components/billing-form";
import { OrderSummary } from "../features/checkout/components/order-summary";
import { PaymentMethod } from "../features/checkout/components/payment-method";
import { FeatureHighlights } from "../layout/feature-highlights";
import { PageBanner } from "../layout/page-banner";
import { getCartSubtotal, useCartStore } from "../stores/cart-store";
import type { CheckoutPayload } from "../types/checkout";

export function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = getCartSubtotal(items);

  const form = useForm<CheckoutPayload>({
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      country: "",
      streetAddress: "",
      city: "",
      province: "",
      zip: "",
      phone: "",
      email: "",
      additionalInformation: "",
      paymentMethod: "bank-transfer"
    }
  });

  const checkoutMutation = useMutation({
    mutationFn: postCheckout,
    onSuccess: () => {
      clearCart();
    }
  });

  if (checkoutMutation.isSuccess) {
    return (
      <>
        <PageBanner backgroundImage="/images/common/banner-shelf.jpg" title="Checkout" />
        <div className="mx-auto grid min-h-[300px] w-[min(1240px,calc(100%-32px))] place-items-center gap-4 py-20 text-center">
          <h1 className="text-3xl font-semibold text-dark">Thank you for your order!</h1>
          <p className="text-muted">Order ID: {checkoutMutation.data?.orderId}</p>
          <Link className="bg-brand px-9 py-3 font-semibold text-white" to="/shop">
            Continue Shopping
          </Link>
        </div>
        <FeatureHighlights />
      </>
    );
  }

  return (
    <>
      <PageBanner backgroundImage="/images/common/banner-shelf.jpg" title="Checkout" />

      <section className="py-16">
        <form
          className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-20 lg:grid-cols-[1fr_0.86fr]"
          noValidate
          onSubmit={form.handleSubmit((values) => {
            checkoutMutation.mutate(values);
          })}
        >
          <BillingForm errors={form.formState.errors} register={form.register} />

          <aside className="self-start">
            <OrderSummary items={items} subtotal={subtotal} />
            <PaymentMethod register={form.register} watch={form.watch} />
            <button
              className="mx-auto flex w-fit rounded-[15px] border border-black px-[102px] py-4 text-xl hover:bg-black hover:text-white disabled:opacity-50"
              disabled={items.length === 0 || checkoutMutation.isPending}
              type="submit"
            >
              {checkoutMutation.isPending ? "Placing order..." : "Place order"}
            </button>
          </aside>
        </form>
      </section>

      <FeatureHighlights />
    </>
  );
}
