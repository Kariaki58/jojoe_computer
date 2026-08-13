import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceCta } from "@/components/ServiceCta";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resolveServiceIcon } from "@/lib/icons";
import type { ServiceRow } from "@/lib/supabase/types";

interface ServicesProps {
  services: ServiceRow[];
  /** The homepage shows a trimmed set; /repairs shows everything. */
  limit?: number;
  showViewAll?: boolean;
}

export function Services({ services, limit, showViewAll }: ServicesProps) {
  const visible = limit ? services.slice(0, limit) : services;

  return (
    <section
      id="services"
      className="section-y bg-paper"
      aria-labelledby="services-heading"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Repairs & support"
          headingId="services-heading"
          title="Everything your technology needs."
          subtitle="From everyday computer problems to professional setups, we provide practical technology solutions designed around you."
        />

        {/* Hairline grid — the 1px gaps are the border. */}
        <Reveal delay={80} className="mt-14 sm:mt-20">
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((service) => {
              const Icon = resolveServiceIcon(service.icon);
              return (
                <li
                  key={service.id}
                  className="group relative flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-mist lg:p-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-[10px] border border-ink/[0.1] bg-paper text-ink transition-colors duration-500 group-hover:border-accent/35 group-hover:text-accent"
                  >
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>

                  <h3 className="type-h3 mt-7 text-ink">{service.title}</h3>

                  <p className="type-body mt-3.5 max-w-[36ch] text-graphite">
                    {service.description}
                  </p>

                  {service.highlights.length ? (
                    <ul className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-[0.75rem] tracking-[-0.005em] text-silver"
                        >
                          <span
                            aria-hidden="true"
                            className="size-[3px] shrink-0 rounded-full bg-ink/25"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-auto">
                    <ServiceCta
                      serviceId={service.slug}
                      serviceTitle={service.title}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="type-body text-graphite">
              Not sure which one you need?{" "}
              <Link
                href="/#contact"
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
              >
                Describe the problem
              </Link>{" "}
              and we&rsquo;ll point you in the right direction.
            </p>

            {showViewAll ? (
              <Link
                href="/repairs"
                className="group inline-flex items-center gap-2 whitespace-nowrap text-[0.875rem] font-medium text-ink transition-colors hover:text-accent"
              >
                All repair services
                <ArrowRight
                  className="size-[15px] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
