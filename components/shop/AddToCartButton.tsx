"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/shop/CartProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { ButtonSize, ButtonVariant } from "@/components/ui/Button";

interface AddToCartButtonProps {
  slug: string;
  name: string;
  price: number | null;
  image: string | null;
  inStock: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
  label?: string;
}

export function AddToCartButton({
  slug,
  name,
  price,
  image,
  inStock,
  size = "md",
  variant = "primary",
  className,
  label = "Add to basket",
}: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  if (!inStock) {
    return (
      <Button
        type="button"
        size={size}
        variant="outlineLight"
        disabled
        className={className}
      >
        Out of stock
      </Button>
    );
  }

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={cn(className)}
      onClick={() => {
        add({ slug, name, price, image });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? "Added" : label}
      {added ? (
        <Check className="size-[15px]" aria-hidden="true" />
      ) : (
        <Plus className="size-[15px]" aria-hidden="true" />
      )}
    </Button>
  );
}
