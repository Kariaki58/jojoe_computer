import Link from "next/link";
import { ArrowRight, ShoppingBag, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const paths = [
  {
    id: "repairs",
    eyebrow: "Repairs & support",
    title: "Something isn't working.",
    copy: "Diagnosis, repairs, upgrades, software, networking and ongoing technical support for people and businesses.",
    points: [
      "Laptop & desktop repairs",
      "Upgrades & installations",
      "Business IT support",
    ],
    href: "/repairs",
    cta: "See repair services",
    Icon: Wrench,
    tone: "light" as const,
  },
  {
    id: "sales",
    eyebrow: "Sales & devices",
    title: "You need the equipment.",
    copy: "Laptops, desktops, components and accessories — checked, set up properly, and backed by the same support.",
    points: [
      "Laptops & desktops",
      "Storage, memory & parts",
      "Accessories & networking",
    ],
    href: "/shop",
    cta: "Browse the shop",
    Icon: ShoppingBag,
    tone: "dark" as const,
  },
];

/**
 * The fork in the road, straight after the hero: repairs on one side, sales on
 * the other. The two halves are literally different surfaces so the split reads
 * before a single word is.
 */
export function PathSplit() {
  return (
    <section
      aria-labelledby="paths-heading"
      className="border-y border-ink/[0.09]"
    >
      <h2 id="paths-heading" className="sr-only">
        What JoJoe Computer Services does
      </h2>

      <div className="grid md:grid-cols-2">
        {paths.map(
          ({ id, eyebrow, title, copy, points, href, cta, Icon, tone }) => {
            const dark = tone === "dark";

            return (
              <Reveal
                key={id}
                delay={dark ? 120 : 0}
                className={dark ? "on-dark bg-ink" : "bg-mist"}
              >
                <div className="flex h-full flex-col px-6 py-14 sm:px-10 md:px-12 md:py-20 lg:px-16 lg:py-24">
                  <div className="flex w-full max-w-[32rem] flex-1 flex-col">
                    <span
                      aria-hidden="true"
                      className={
                        dark
                          ? "flex size-12 items-center justify-center rounded-[12px] border border-white/[0.14] text-white"
                          : "flex size-12 items-center justify-center rounded-[12px] border border-ink/[0.12] bg-paper text-ink"
                      }
                    >
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>

                    <p
                      className={`type-eyebrow mt-8 ${dark ? "text-silver" : "text-graphite"}`}
                    >
                      {eyebrow}
                    </p>

                    <h3
                      className={`type-h2 mt-4 ${dark ? "text-white" : "text-ink"}`}
                    >
                      {title}
                    </h3>

                    <p
                      className={`type-lead mt-5 ${dark ? "text-white/60" : "text-graphite"}`}
                    >
                      {copy}
                    </p>

                    <ul className="mt-8">
                      {points.map((point) => (
                        <li
                          key={point}
                          className={`flex items-center gap-3 border-t py-3 text-[0.875rem] tracking-[-0.01em] ${
                            dark
                              ? "border-white/[0.09] text-white/70"
                              : "border-ink/[0.09] text-graphite"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="size-1 shrink-0 rounded-full bg-accent"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10">
                      <Link
                        href={href}
                        className={`group inline-flex h-[3.25rem] items-center gap-2 rounded-full px-7 text-[0.9688rem] font-medium tracking-[-0.01em] transition-all duration-300 active:scale-[0.98] ${
                          dark
                            ? "bg-white text-ink hover:bg-white/90"
                            : "bg-ink text-white hover:bg-ink-raised"
                        }`}
                      >
                        {cta}
                        <ArrowRight
                          className="size-[17px] transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          },
        )}
      </div>
    </section>
  );
}
