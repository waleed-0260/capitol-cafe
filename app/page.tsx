import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, Wifi, Leaf, Sofa } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { menu } from "@/data/menu";
import { restaurant, getTodayHoursLine } from "@/data/restaurant";
import { DishCard } from "@/components/dish-card";

const featuredIds = [
  "hainanese-chicken-chop",
  "half-boiled-eggs",
  "capitol-nasi-lemak",
  "cendol",
];

const reviews = [
  {
    quote:
      "The Hainanese chicken chop tastes exactly like the kopitiams I grew up with — that brown sauce is the real deal.",
    name: "Regular customer",
  },
  {
    quote:
      "Quick, casual, and no fuss. In and out with a full plate of char kway teow in under fifteen minutes.",
    name: "Lunchtime regular",
  },
  {
    quote:
      "Honestly great value for what you pay — a full breakfast set and a teh tarik for under RM 15.",
    name: "Weekend walk-in",
  },
];

const amenityIcons: Record<string, typeof Wifi> = {
  "Outdoor seating": Sofa,
  "Vegan options": Leaf,
  "Wi-Fi": Wifi,
};

export default function Home() {
  const featured = featuredIds
    .map((id) => menu.find((d) => d.id === id))
    .filter(Boolean);

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80&auto=format"
          alt="Kopitiam breakfast spread with kaya toast, eggs, and coffee"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-24">
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold tracking-widest text-primary uppercase">
            Since the kopitiam days
          </span>
          <h1 className="font-heading text-5xl font-extrabold text-foreground sm:text-6xl">
            Capitol Cafe
          </h1>
          <p className="max-w-lg text-lg text-foreground/80">
            Classic Malaysian Kopitiam Favourites — Bukit Bintang, KL
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button
              render={<Link href="/menu" />}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Order Online
            </Button>
            <Button
              render={<Link href="/reserve" />}
              size="lg"
              variant="outline"
              className="border-primary text-foreground hover:bg-primary/10"
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      </section>

      {/* Kopitiam story strip */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            An everyday neighbourhood kopitiam
          </h2>
          <p className="mt-4 text-foreground/80">
            Capitol Cafe has been dishing out nostalgic Malaysian-Chinese
            comfort food to regulars and walk-ins alike — the kind of place
            where marble-top tables and old-school signage set the mood for a
            simple, satisfying meal. Pull up a chair outdoors, connect to our
            free Wi-Fi, and settle in for kopitiam classics done the way they
            always have been.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {restaurant.amenities.map((amenity) => {
              const Icon = amenityIcons[amenity] ?? Leaf;
              return (
                <Badge
                  key={amenity}
                  variant="outline"
                  className="gap-1.5 bg-background px-3 py-1.5 text-sm"
                >
                  <Icon className="size-3.5" />
                  {amenity}
                </Badge>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu teaser */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Kopitiam Favourites
              </h2>
              <p className="mt-1 text-muted-foreground">
                The dishes regulars keep coming back for.
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden text-sm font-medium text-accent hover:underline sm:block"
            >
              View Full Menu →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map(
              (dish) => dish && <DishCard key={dish.id} dish={dish} />
            )}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/menu" className="text-sm font-medium text-accent">
              View Full Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            What regulars say
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <Card key={review.name}>
                <CardHeader>
                  <div className="flex gap-0.5 text-gold">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i}>{s}</span>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">“{review.quote}”</p>
                </CardContent>
                <CardFooter className="border-t-0 bg-transparent px-4 pb-4 text-sm text-muted-foreground">
                  {review.name}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location / hours strip */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16">
          <Card className="flex flex-col gap-6 p-2 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">{restaurant.address}</p>
                <p className="text-sm text-muted-foreground">
                  {restaurant.pricePerPerson} per person
                </p>
              </div>
            </div>
            <Separator className="sm:hidden" />
            <div className="flex items-center gap-3">
              <Phone className="size-5 shrink-0 text-primary" />
              <span>{restaurant.phone}</span>
            </div>
            <Separator className="sm:hidden" />
            <div className="flex items-center gap-3">
              <Clock className="size-5 shrink-0 text-primary" />
              <span>{getTodayHoursLine()}</span>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
