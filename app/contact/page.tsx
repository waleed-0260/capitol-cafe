import { MapPin, Phone, Clock } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";
import { Card, CardContent } from "@/components/ui/card";
import { restaurant } from "@/data/restaurant";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Card className="mb-8">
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

      <ComingSoon
        heading="Contact page coming soon"
        supportingLine="We're putting together a map, contact form, and more ways to reach us. Call us directly in the meantime."
        icon={MapPin}
      />
    </div>
  );
}
