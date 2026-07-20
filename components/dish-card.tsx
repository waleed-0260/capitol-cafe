"use client";

import * as React from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";

import type { Dish } from "@/data/menu";
import { useCart } from "@/context/cart-context";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DishCard({ dish }: { dish: Dish }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  const handleAdd = () => {
    addItem(dish, quantity);
    toast.success("Added to your order", {
      description: `${dish.name} × ${quantity}`,
    });
    setQuantity(1);
  };

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover"
        />
        {dish.popular && (
          <Badge className="absolute top-2 left-2 border-none bg-gold text-espresso">
            Popular
          </Badge>
        )}
        {dish.vegan && (
          <Badge
            variant="outline"
            className="absolute top-2 right-2 bg-background/90"
          >
            Vegan
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2">
          <span>{dish.name}</span>
          <span className="whitespace-nowrap text-accent">
            RM {dish.price.toFixed(2)}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{dish.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2 border-t-0 bg-transparent px-4">
        <div className="flex items-center gap-1 rounded-lg border border-border">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Minus />
          </Button>
          <span className="w-5 text-center text-sm font-medium">
            {quantity}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <Plus />
          </Button>
        </div>
        <Button
          type="button"
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={handleAdd}
        >
          Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
}
