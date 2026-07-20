import { z } from "zod";

export const checkoutSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(8, "Please enter a valid phone number"),
    email: z.email("Please enter a valid email"),
    fulfillment: z.enum(["pickup", "delivery"]),
    street: z.string().optional(),
    unit: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    date: z.date({ error: "Please pick a date" }),
    time: z.string().min(1, "Please pick a time"),
    instructions: z.string().optional(),
    payment: z.enum(["counter", "card"]),
  })
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.street && data.street.trim().length > 0),
    { message: "Street address is required for delivery", path: ["street"] }
  )
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.city && data.city.trim().length > 0),
    { message: "City is required for delivery", path: ["city"] }
  )
  .refine(
    (data) =>
      data.fulfillment !== "delivery" ||
      (data.postcode && data.postcode.trim().length > 0),
    { message: "Postcode is required for delivery", path: ["postcode"] }
  );

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const reservationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email"),
  date: z.date({ error: "Please pick a date" }),
  mealTime: z.enum(["breakfast", "lunch", "afternoon-tea", "dinner"]),
  timeSlot: z.string().min(1, "Please pick a time slot"),
  partySize: z.string().min(1, "Please select a party size"),
  occasion: z.string().optional(),
  requests: z.string().optional(),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;
