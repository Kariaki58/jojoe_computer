import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductRow } from "@/lib/supabase/types";

export function ShopPreview({ products }: { products: ProductRow[] }) {
  if (!products.length) return null;

  return (
    <section
      id="shop"
      className="section-y bg-mist"
      aria-labelledby="shop-preview-heading"
    >
      <div className="shell">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Sales & devices"
            headingId="shop-preview-heading"
            title="Equipment, ready to work."
            subtitle="Devices, components and accessories — set up properly before they reach you, and supported afterwards."
            className="max-w-2xl"
          />

          <Reveal delay={120}>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-[0.875rem] font-medium text-ink transition-colors hover:text-accent"
            >
              Browse the shop
              <ArrowRight
                className="size-[15px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
