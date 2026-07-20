"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, CheckCircle2 } from "lucide-react";

import { checkoutSchema, type CheckoutFormValues } from "@/lib/validations";
import { useCart } from "@/context/cart-context";
import { pickupDeliveryTimeSlots } from "@/lib/time-slots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function CheckoutForm() {
  const { items, subtotal, serviceCharge, total, clearCart } = useCart();
  const [orderNumber, setOrderNumber] = React.useState<string | null>(null);
  const [submittedValues, setSubmittedValues] =
    React.useState<CheckoutFormValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      fulfillment: "pickup",
      street: "",
      unit: "",
      city: "",
      postcode: "",
      time: "",
      instructions: "",
      payment: "counter",
    },
  });

  const fulfillment = watch("fulfillment");

  const onSubmit = (values: CheckoutFormValues) => {
    // TODO: connect to backend
    setSubmittedValues(values);
    setOrderNumber(`CC-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  };

  if (orderNumber && submittedValues) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader className="items-center">
          <CheckCircle2 className="size-12 text-primary" />
          <CardTitle className="text-xl">Order placed!</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <p className="text-muted-foreground">
            Order number <span className="font-semibold text-foreground">{orderNumber}</span>
          </p>
          <p className="text-muted-foreground">
            We&apos;ll contact you shortly to confirm.
          </p>
          <Separator className="my-3" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left text-sm">
            <span className="text-muted-foreground">Name</span>
            <span>{submittedValues.fullName}</span>
            <span className="text-muted-foreground">Fulfillment</span>
            <span className="capitalize">{submittedValues.fulfillment}</span>
            <span className="text-muted-foreground">Time</span>
            <span>{submittedValues.time}</span>
            <span className="text-muted-foreground">Total</span>
            <span>RM {total.toFixed(2)}</span>
          </div>
        </CardContent>
        <CardFooter className="justify-center border-t-0 bg-transparent px-4 pb-4">
          <Button render={<Link href="/menu" />}>Back to Menu</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]"
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...register("fullName")} />
            {errors.fullName && (
              <p className="text-xs text-accent">{errors.fullName.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" type="tel" {...register("phone")} />
            {errors.phone && (
              <p className="text-xs text-accent">{errors.phone.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email && (
              <p className="text-xs text-accent">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Fulfillment</Label>
          <Controller
            control={control}
            name="fulfillment"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="grid-cols-2"
              >
                <label className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
                  <RadioGroupItem value="pickup" />
                  Pickup
                </label>
                <label className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
                  <RadioGroupItem value="delivery" />
                  Delivery
                </label>
              </RadioGroup>
            )}
          />
        </div>

        {fulfillment === "delivery" && (
          <div className="grid grid-cols-1 gap-4 rounded-lg bg-secondary/40 p-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label htmlFor="street">Street address</Label>
              <Input id="street" {...register("street")} />
              {errors.street && (
                <p className="text-xs text-accent">{errors.street.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="unit">Unit / floor (optional)</Label>
              <Input id="unit" {...register("unit")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register("city")} />
              {errors.city && (
                <p className="text-xs text-accent">{errors.city.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="postcode">Postcode</Label>
              <Input id="postcode" {...register("postcode")} />
              {errors.postcode && (
                <p className="text-xs text-accent">
                  {errors.postcode.message}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label>Preferred date</Label>
            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        className="justify-start font-normal"
                      />
                    }
                  >
                    <CalendarIcon className="size-4" />
                    {field.value
                      ? field.value.toLocaleDateString()
                      : "Pick a date"}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={{ before: new Date() }}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.date && (
              <p className="text-xs text-accent">{errors.date.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Preferred time</Label>
            <Controller
              control={control}
              name="time"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {pickupDeliveryTimeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.time && (
              <p className="text-xs text-accent">{errors.time.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="instructions">
            Special instructions (optional)
          </Label>
          <Textarea
            id="instructions"
            placeholder="e.g. less sweet teh tarik, no peanuts"
            {...register("instructions")}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Payment method</Label>
          <Controller
            control={control}
            name="payment"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="grid-cols-2"
              >
                <label className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
                  <RadioGroupItem value="counter" />
                  Pay at counter
                </label>
                <label className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">
                  <RadioGroupItem value="card" />
                  Card on file
                </label>
              </RadioGroup>
            )}
          />
          {/* TODO: integrate payment gateway */}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={items.length === 0}
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        >
          Place Order
        </Button>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {items.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Your order is empty.{" "}
                <Link href="/menu" className="text-accent underline">
                  Browse the menu
                </Link>
                .
              </p>
            ) : (
              <ul className="flex flex-col gap-2 text-sm">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>RM {(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
            <Separator />
            <div className="flex flex-col gap-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Service charge (10%)
                </span>
                <span>RM {serviceCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>RM {total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
