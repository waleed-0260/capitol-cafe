"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";

import { cn } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/cart-sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, setIsOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="font-heading text-lg font-extrabold tracking-widest text-accent"
        >
          CAPITOL CAFE
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "border-b-2 border-transparent pb-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground",
                  active && "border-primary text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={<Link href="/reserve" />}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Reserve Now
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={`Open cart, ${itemCount} items`}
            className="relative"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingBag />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      <nav className="flex items-center gap-4 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium whitespace-nowrap text-foreground/80"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <CartSheet />
    </header>
  );
}
