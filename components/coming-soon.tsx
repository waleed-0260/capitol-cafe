import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ComingSoon({
  heading = "Contact page coming soon",
  supportingLine = "We're putting the finishing touches on this page. In the meantime, give us a call or drop by — details are below.",
  icon: Icon = MapPin,
}: {
  heading?: string;
  supportingLine?: string;
  icon?: LucideIcon;
}) {
  return (
    <div
      className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-cover bg-center px-6 py-20 text-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,241,227,0.9), rgba(247,241,227,0.9)), url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format)",
      }}
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
        <Icon className="size-7" />
      </div>
      <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
        {heading}
      </h2>
      <p className="mt-2 max-w-md text-muted-foreground">{supportingLine}</p>
      <Button
        render={<Link href="/" />}
        className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
      >
        Back to Home
      </Button>
    </div>
  );
}
