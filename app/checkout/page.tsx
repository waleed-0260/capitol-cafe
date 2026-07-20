import { CheckoutForm } from "@/components/checkout-form";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Checkout
        </h1>
        <p className="mt-2 text-muted-foreground">
          Confirm your order details below.
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
