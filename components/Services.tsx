import { services } from "@/data/services";
import { ServiceCta } from "@/components/ServiceCta";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section
      id="services"
      className="section-y bg-paper"
      aria-labelledby="services-heading"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Services"
          headingId="services-heading"
          title="Everything your technology needs."
          subtitle="From everyday computer problems to professional setups, we provide practical technology solutions designed around you."
        />

        {/* Hairline grid — the 1px gaps are the border. */}
        <Reveal delay={80} className="mt-14 sm:mt-20">
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li
                  key={service.id}
                  className="group relative flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-mist lg:p-10"
                >
                  {/* Accent hairline on hover */}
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

                  <div className="mt-auto">
                    <ServiceCta
                      serviceId={service.id}
                      serviceTitle={service.title}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <p className="type-body mt-10 text-graphite">
            Not sure which one you need?{" "}
            <a
              href="#contact"
              className="font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
            >
              Describe the problem
            </a>{" "}
            and we&rsquo;ll point you in the right direction.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
