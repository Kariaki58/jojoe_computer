"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/shop/CartProvider";
import { cn } from "@/lib/utils";

/** Basket trigger in the navigation. Renders the same on server and client. */
export function CartButton({ tone }: { tone: "light" | "dark" }) {
  const { count, open } = useCart();
  const onDark = tone === "dark";

  return (
    <button
      type="button"
      onClick={open}
      aria-label={count > 0 ? `Open basket, ${count} items` : "Open basket"}
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full transition-colors duration-300",
        onDark
          ? "text-white/70 hover:bg-white/10 hover:text-white"
          : "text-graphite hover:bg-ink/[0.06] hover:text-ink",
      )}
    >
      <ShoppingBag
        className="size-[19px]"
        strokeWidth={1.7}
        aria-hidden="true"
      />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute right-1 top-1 flex min-w-[17px] items-center justify-center rounded-full bg-accent px-1 text-[0.625rem] font-semibold leading-[17px] text-white"
        >
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </button>
  );
}
