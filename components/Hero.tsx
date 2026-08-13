import { ArrowRight, MapPin } from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const capabilities = [
  "Repairs",
  "Upgrades",
  "Software & OS",
  "Networking",
  "Business IT",
];

export function Hero() {
  return (
    <section
      id="home"
      className="on-dark relative isolate overflow-hidden bg-ink"
      aria-labelledby="hero-heading"
    >
      {/* Backdrop: grid field + soft light source, both masked to stay subtle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-field mask-fade" />
        <div className="absolute left-1/2 top-[-18rem] h-[42rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(15,98,254,0.16),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-12 pb-20 pt-[6.5rem] sm:pb-28 sm:pt-[8rem] md:pt-[9rem] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-32">
          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] py-2 pl-3 pr-4 backdrop-blur-sm">
                <MapPin
                  className="size-[14px] text-accent"
                  aria-hidden="true"
                />
                <span className="text-[0.75rem] tracking-[-0.005em] text-white/70">
                  Serving Port Harcourt, Nigeria
                </span>
              </p>
            </Reveal>

            <Reveal delay={90}>
              <h1
                id="hero-heading"
                className="type-display mt-8 text-white [text-wrap:balance]"
              >
                Technology
                <br className="hidden sm:block" /> That Just Works.
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <p className="type-lead mt-7 max-w-xl text-white/60">
                Professional computer services, repairs, setup, and technical
                support for people and businesses in Port Harcourt.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="#contact"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Get a Service
                  <ArrowRight
                    className="size-[17px] transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink
                  href="#services"
                  size="lg"
                  variant="outlineDark"
                  className="w-full sm:w-auto"
                >
                  Explore Services
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.09] pt-7 lg:mt-14">
                {capabilities.map((item) => (
                  <li
                    key={item}
                    className="text-[0.8125rem] tracking-[-0.005em] text-white/45"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5 lg:pl-4 xl:pl-10">
            <Reveal delay={200}>
              <HeroVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
