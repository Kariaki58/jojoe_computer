import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ImageOff, MessageCircle, Phone } from "lucide-react";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { ProductCard } from "@/components/shop/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, getProducts } from "@/lib/supabase/queries";
import { whatsappLink } from "@/lib/whatsapp";
import { site, telHref } from "@/data/site";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description:
      product.summary ?? `${product.name} from ${site.name}, Port Harcourt.`,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: product.image_url
      ? { images: [{ url: product.image_url }] }
      : undefined,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const related = (await getProducts({ category: product.category, limit: 4 }))
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const specs = Object.entries(product.specs ?? {});
  const images = [product.image_url, ...product.gallery].filter(
    (src): src is string => Boolean(src),
  );

  const enquiryLink = whatsappLink(
    `Hello ${site.shortName}, I'd like to ask about the ${product.name}.`,
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.name },
        ]}
        eyebrow={product.category}
        title={product.name}
        subtitle={product.summary ?? undefined}
        className="pb-10 sm:pb-12 lg:pb-14"
      />

      <section className="section-y bg-paper" aria-label={product.name}>
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden border border-ink/[0.09] bg-mist">
                  {images[0] ? (
                    <Image
                      src={images[0]}
                      alt={product.name}
                      fill
                      priority
                      sizes="(min-width: 1024px) 58vw, 92vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex size-full flex-col items-center justify-center gap-3 text-silver">
                      <ImageOff
                        className="size-8"
                        strokeWidth={1.2}
                        aria-hidden="true"
                      />
                      <span className="text-[0.8125rem]">
                        Photo coming soon
                      </span>
                    </span>
                  )}
                </div>
              </Reveal>

              {images.length > 1 ? (
                <Reveal delay={80}>
                  <ul className="mt-3 grid grid-cols-4 gap-3">
                    {images.slice(1, 5).map((src) => (
                      <li
                        key={src}
                        className="relative aspect-square overflow-hidden border border-ink/[0.09] bg-mist"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="20vw"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
            </div>

            {/* Detail */}
            <div className="lg:col-span-5">
              <Reveal delay={60}>
                <div className="border-b border-ink/[0.09] pb-7">
                  <p className="text-[2rem] font-semibold tabular-nums tracking-[-0.03em] text-ink">
                    {formatPrice(product.price)}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <span
                      className={
                        product.in_stock
                          ? "inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-[0.75rem] font-medium text-accent"
                          : "inline-flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-3 py-1.5 text-[0.75rem] font-medium text-graphite"
                      }
                    >
                      {product.in_stock ? (
                        <>
                          <Check className="size-3.5" aria-hidden="true" />
                          In stock
                        </>
                      ) : (
                        "Out of stock"
                      )}
                    </span>

                    <span className="rounded-full border border-ink/[0.12] px-3 py-1.5 text-[0.75rem] text-graphite">
                      {product.condition}
                    </span>

                    {product.brand ? (
                      <span className="rounded-full border border-ink/[0.12] px-3 py-1.5 text-[0.75rem] text-graphite">
                        {product.brand}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={110}>
                <div className="mt-7 flex flex-col gap-3">
                  <AddToCartButton
                    slug={product.slug}
                    name={product.name}
                    price={product.price}
                    image={product.image_url}
                    inStock={product.in_stock}
                    size="lg"
                    className="w-full"
                  />

                  <ButtonLink
                    href={enquiryLink}
                    external
                    size="lg"
                    variant="outlineLight"
                    className="w-full"
                  >
                    <MessageCircle className="size-[17px]" aria-hidden="true" />
                    Ask about this on WhatsApp
                  </ButtonLink>
                </div>

                <p className="mt-4 flex items-center gap-2 text-[0.8125rem] text-graphite">
                  <Phone
                    className="size-[14px] text-accent"
                    aria-hidden="true"
                  />
                  Or call{" "}
                  <a
                    href={telHref}
                    className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
                  >
                    {site.phoneDisplay}
                  </a>
                </p>
              </Reveal>

              {product.description ? (
                <Reveal delay={150}>
                  <div className="mt-10 border-t border-ink/[0.09] pt-7">
                    <h2 className="type-eyebrow text-graphite">Details</h2>
                    <p className="type-body mt-4 whitespace-pre-line text-graphite">
                      {product.description}
                    </p>
                  </div>
                </Reveal>
              ) : null}

              {specs.length ? (
                <Reveal delay={190}>
                  <div className="mt-9 border-t border-ink/[0.09] pt-7">
                    <h2 className="type-eyebrow text-graphite">
                      Specification
                    </h2>
                    <dl className="mt-4">
                      {specs.map(([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between gap-6 border-b border-ink/[0.07] py-3 text-[0.875rem]"
                        >
                          <dt className="text-graphite">{key}</dt>
                          <dd className="text-right font-medium text-ink">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section
          className="section-y bg-mist"
          aria-labelledby="related-heading"
        >
          <div className="shell">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-heading" className="type-h3 text-ink">
                More in {product.category}
              </h2>
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="whitespace-nowrap text-[0.875rem] font-medium text-ink transition-colors hover:text-accent"
              >
                View all
              </Link>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
