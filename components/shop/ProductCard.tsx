import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { formatPrice } from "@/lib/format";
import type { ProductRow } from "@/lib/supabase/types";

export function ProductCard({ product }: { product: ProductRow }) {
  return (
    <li className="group relative flex flex-col bg-paper">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-mist"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-silver">
            <ImageOff className="size-7" strokeWidth={1.2} aria-hidden="true" />
            <span className="sr-only">No photo yet</span>
          </span>
        )}

        {!product.in_stock ? (
          <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
            Out of stock
          </span>
        ) : product.condition !== "New" ? (
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-ink backdrop-blur-sm">
            {product.condition}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="type-eyebrow text-silver">{product.category}</p>

        <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
          <Link
            href={`/shop/${product.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>

        {product.summary ? (
          <p className="mt-2 line-clamp-2 text-[0.875rem] leading-relaxed text-graphite">
            {product.summary}
          </p>
        ) : null}

        <div className="mt-5 flex items-center justify-between gap-3 pt-1">
          <span className="text-[1.0625rem] font-semibold tabular-nums tracking-[-0.02em] text-ink">
            {formatPrice(product.price)}
          </span>

          {/* Sits above the card-wide link overlay so it stays clickable. */}
          <span className="relative z-10">
            <AddToCartButton
              slug={product.slug}
              name={product.name}
              price={product.price}
              image={product.image_url}
              inStock={product.in_stock}
              size="sm"
              label="Add"
            />
          </span>
        </div>
      </div>
    </li>
  );
}
