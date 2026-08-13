import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { mailtoHref, site, telHref } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { MapPlaceholder } from "@/components/ui/MapPlaceholder";
import { Reveal } from "@/components/ui/Reveal";

export function Location() {
  return (
    <section
      id="location"
      className="section-y bg-paper"
      aria-labelledby="location-heading"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="type-eyebrow flex items-center gap-2.5 text-graphite">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Location
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h2 id="location-heading" className="type-h2 mt-5 text-ink">
                Visit JoJoe Computer Services.
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <address className="mt-9 not-italic">
                <ul className="border-t border-ink/[0.09]">
                  <li className="flex items-start gap-4 border-b border-ink/[0.09] py-6">
                    <MapPin
                      className="mt-0.5 size-[18px] shrink-0 text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="type-eyebrow text-silver">Address</p>
                      <p className="mt-2.5 text-[1.0625rem] leading-[1.55] tracking-[-0.015em] text-ink">
                        {site.address.street}
                        <br />
                        {site.address.area}
                        <br />
                        {site.address.landmark}
                      </p>
                    </div>
                  </li>

                  <li className="border-b border-ink/[0.09]">
                    <a
                      href={telHref}
                      className="group flex items-start gap-4 py-6"
                    >
                      <Phone
                        className="mt-0.5 size-[18px] shrink-0 text-accent"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="type-eyebrow text-silver">Phone</p>
                        <p className="mt-2.5 text-[1.0625rem] tracking-[-0.015em] text-ink tabular-nums transition-colors duration-300 group-hover:text-accent">
                          {site.phoneDisplay}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li className="border-b border-ink/[0.09]">
                    <a
                      href={mailtoHref}
                      className="group flex items-start gap-4 py-6"
                    >
                      <Mail
                        className="mt-0.5 size-[18px] shrink-0 text-accent"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="type-eyebrow text-silver">Email</p>
                        <p className="mt-2.5 break-all text-[1.0625rem] tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent">
                          {site.email}
                        </p>
                      </div>
                    </a>
                  </li>
                </ul>
              </address>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-9">
                <ButtonLink
                  href={site.socials.directions}
                  external
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get Directions
                  <ArrowUpRight
                    className="size-[17px] transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <div className="lg:col-span-7">
            <Reveal delay={140} className="h-full">
              <MapPlaceholder />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
