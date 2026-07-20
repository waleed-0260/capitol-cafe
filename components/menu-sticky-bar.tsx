"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

export function MenuStickyBar() {
  const { itemCount, total, setIsOpen } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="text-sm font-medium">
          {itemCount} item{itemCount > 1 ? "s" : ""} · RM {total.toFixed(2)}
        </span>
        <Button
          type="button"
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => setIsOpen(true)}
        >
          View Order
        </Button>
      </div>
    </div>
  );
}
