"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, CheckCircle2 } from "lucide-react";

import { reservationSchema, type ReservationFormValues } from "@/lib/validations";
import { mealTimeSlots } from "@/lib/time-slots";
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

const mealTimeOptions = [
  { value: "breakfast", label: "Breakfast" },
  { value: "lunch", label: "Lunch" },
  { value: "afternoon-tea", label: "Afternoon Tea" },
  { value: "dinner", label: "Dinner" },
] as const;

const partySizeOptions = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10+",
];

const occasionOptions = [
  "Birthday",
  "Casual",
  "Business",
  "Family Gathering",
  "Other",
];

export function ReservationForm() {
  const [confirmed, setConfirmed] = React.useState<ReservationFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    control,
    watch,
    resetField,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      mealTime: "breakfast",
      timeSlot: "",
      partySize: "2",
      occasion: "",
      requests: "",
    },
  });

  const mealTime = watch("mealTime");

  const onSubmit = (values: ReservationFormValues) => {
    // TODO: connect to backend
    setConfirmed(values);
  };

  if (confirmed) {
    const mealLabel = mealTimeOptions.find(
      (m) => m.value === confirmed.mealTime
    )?.label;
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader className="items-center">
          <CheckCircle2 className="size-12 text-primary" />
          <CardTitle className="text-xl">
            Reservation request received
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <p className="text-muted-foreground">
            Our team will confirm via phone shortly.
          </p>
          <Separator className="my-3" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left text-sm">
            <span className="text-muted-foreground">Name</span>
            <span>{confirmed.fullName}</span>
            <span className="text-muted-foreground">Date</span>
            <span>{confirmed.date.toLocaleDateString()}</span>
            <span className="text-muted-foreground">Meal</span>
            <span>{mealLabel}</span>
            <span className="text-muted-foreground">Time</span>
            <span>{confirmed.timeSlot}</span>
            <span className="text-muted-foreground">Party size</span>
            <span>{confirmed.partySize}</span>
            {confirmed.occasion && (
              <>
                <span className="text-muted-foreground">Occasion</span>
                <span>{confirmed.occasion}</span>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="justify-center border-t-0 bg-transparent px-4 pb-4">
          <Button render={<Link href="/" />}>Back to Home</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
    >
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

      <div className="flex flex-col gap-1.5">
        <Label>Date</Label>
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
                    className="w-full justify-start font-normal sm:w-auto"
                  />
                }
              >
                <CalendarIcon className="size-4" />
                {field.value ? field.value.toLocaleDateString() : "Pick a date"}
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

      <div className="flex flex-col gap-2">
        <Label>Meal time</Label>
        <Controller
          control={control}
          name="mealTime"
          render={({ field }) => (
            <RadioGroup
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                resetField("timeSlot", { defaultValue: "" });
              }}
              className="grid-cols-2 sm:grid-cols-4"
            >
              {mealTimeOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm"
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label>Preferred time slot</Label>
          <Controller
            control={control}
            name="timeSlot"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {(mealTimeSlots[mealTime] ?? []).map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.timeSlot && (
            <p className="text-xs text-accent">{errors.timeSlot.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Party size</Label>
          <Controller
            control={control}
            name="partySize"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select party size" />
                </SelectTrigger>
                <SelectContent>
                  {partySizeOptions.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size === "10+" ? "10+ — we'll contact you" : size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Occasion (optional)</Label>
        <Controller
          control={control}
          name="occasion"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-full sm:w-1/2">
                <SelectValue placeholder="Select an occasion" />
              </SelectTrigger>
              <SelectContent>
                {occasionOptions.map((occasion) => (
                  <SelectItem key={occasion} value={occasion}>
                    {occasion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="requests">Special requests (optional)</Label>
        <Textarea
          id="requests"
          placeholder="Dietary notes, outdoor seating preference, etc."
          {...register("requests")}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
      >
        Request Reservation
      </Button>
    </form>
  );
}
