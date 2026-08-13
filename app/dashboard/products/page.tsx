import Link from "next/link";
import Image from "next/image";
import { ImageOff, Plus } from "lucide-react";
import { Badge } from "@/components/dashboard/fields";
import { formatPrice } from "@/lib/format";
import { listProducts } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function DashboardProductsPage() {
  const products = await listProducts();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="type-h2 text-ink">Products</h1>
          <p className="type-body mt-3 text-graphite">
            {products.length} {products.length === 1 ? "item" : "items"} in the
            shop.
          </p>
        </div>

        <Link
          href="/dashboard/products/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-ink-raised"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add product
        </Link>
      </div>

      {products.length ? (
        <ul className="mt-10 overflow-hidden rounded-[6px] border border-ink/[0.09] bg-paper">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 border-b border-ink/[0.07] p-4 last:border-b-0 hover:bg-mist/60"
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-[6px] border border-ink/[0.08] bg-mist">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex size-full items-center justify-center text-silver">
                    <ImageOff
                      className="size-4"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/dashboard/products/${product.id}`}
                  className="block truncate text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
                >
                  {product.name}
                </Link>
                <p className="mt-0.5 truncate text-[0.75rem] text-silver">
                  {product.category}
                  {product.brand ? ` · ${product.brand}` : ""} ·{" "}
                  {product.condition}
                </p>
              </div>

              <span className="hidden w-28 shrink-0 text-right text-[0.875rem] tabular-nums text-graphite sm:block">
                {formatPrice(product.price)}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                {!product.in_stock ? (
                  <Badge status="closed">Out of stock</Badge>
                ) : null}
                <Badge status={product.published ? "published" : "draft"}>
                  {product.published ? "Live" : "Draft"}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[6px] border border-dashed border-ink/[0.16] bg-paper px-6 py-20 text-center">
          <h2 className="type-h3 text-ink">No products yet.</h2>
          <p className="type-body mx-auto mt-3 max-w-sm text-graphite">
            Add your first item and it appears in the shop straight away.
          </p>
          <Link
            href="/dashboard/products/new"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.875rem] font-medium text-white transition-colors hover:bg-accent-deep"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add product
          </Link>
        </div>
      )}
    </>
  );
}
