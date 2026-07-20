import { MapPin, Phone, Clock } from "lucide-react";

import { ReservationForm } from "@/components/reservation-form";
import { Card, CardContent } from "@/components/ui/card";
import { restaurant } from "@/data/restaurant";

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Reserve a Table
        </h1>
        <p className="mt-2 text-muted-foreground">
          Save your spot at Capitol Cafe — outdoor seating available.
        </p>
      </div>

      <ReservationForm />

      <Card className="mt-8">
        <CardContent className="flex flex-col gap-3 text-sm">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{restaurant.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" />
            <span>{restaurant.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-primary" />
            <span>{restaurant.hours}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
