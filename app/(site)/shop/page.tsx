import type { Metadata } from "next";
import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getProductCategories, getProducts } from "@/lib/supabase/queries";
import { cn } from "@/lib/utils";
import { telHref, site } from "@/data/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop — Laptops, Components & Accessories",
  description:
    "Laptops, desktops, storage, memory, networking equipment and accessories from JoJoe Computer Services, Port Harcourt. Order on WhatsApp.",
  alternates: { canonical: "/shop" },
};

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  const [categories, products] = await Promise.all([
    getProductCategories(),
    getProducts({ category }),
  ]);

  const activeCategory =
    category && categories.includes(category) ? category : null;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        eyebrow="Sales & devices"
        title="Equipment, ready to work."
        subtitle="Add what you need to the basket and send it over on WhatsApp — we'll confirm availability, price and delivery."
      />

      {/* Filters */}
      <div className="sticky top-[64px] z-30 border-b border-ink/[0.09] bg-paper/92 backdrop-blur-xl lg:top-[70px]">
        <div className="shell">
          <ul className="-mx-1 flex items-center gap-1 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <li>
              <Link
                href="/shop"
                aria-current={!activeCategory ? "page" : undefined}
                className={cn(
                  "inline-flex whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-300",
                  !activeCategory
                    ? "bg-ink text-white"
                    : "text-graphite hover:bg-ink/[0.05] hover:text-ink",
                )}
              >
                All
              </Link>
            </li>
            {categories.map((name) => (
              <li key={name}>
                <Link
                  href={`/shop?category=${encodeURIComponent(name)}`}
                  aria-current={activeCategory === name ? "page" : undefined}
                  className={cn(
                    "inline-flex whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.01em] transition-colors duration-300",
                    activeCategory === name
                      ? "bg-ink text-white"
                      : "text-graphite hover:bg-ink/[0.05] hover:text-ink",
                  )}
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="section-y bg-paper" aria-label="Products">
        <div className="shell">
          {products.length ? (
            <>
              <p className="type-body mb-8 text-silver">
                {products.length} {products.length === 1 ? "item" : "items"}
                {activeCategory ? ` in ${activeCategory}` : ""}
              </p>

              <Reveal>
                <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </ul>
              </Reveal>
            </>
          ) : (
            <div className="flex flex-col items-center border border-ink/[0.09] px-6 py-24 text-center">
              <PackageSearch
                className="size-8 text-silver"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <h2 className="type-h3 mt-6 text-ink">Nothing here yet.</h2>
              <p className="type-body mt-3 max-w-sm text-graphite">
                There&rsquo;s nothing listed in this category right now. Tell us
                what you&rsquo;re looking for and we&rsquo;ll source it.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/shop" variant="outlineLight">
                  View all products
                </ButtonLink>
                <ButtonLink href={telHref}>Call {site.phoneDisplay}</ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
