import { reasons } from "@/data/reasons";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function WhyJoJoe() {
  return (
    <section
      id="why-jojoe"
      className="section-y bg-paper"
      aria-labelledby="why-heading"
    >
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Sticky intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="type-eyebrow flex items-center gap-2.5 text-graphite">
                  <span className="h-px w-6 bg-accent" aria-hidden="true" />
                  Why JoJoe
                </p>
              </Reveal>

              <Reveal delay={70}>
                <h2 id="why-heading" className="type-h2 mt-5 text-ink">
                  Built around your technology.
                </h2>
              </Reveal>

              <Reveal delay={130}>
                <p className="type-lead mt-6 max-w-md text-graphite">
                  Good technical work is mostly about care: understanding the
                  problem properly, explaining it plainly, and doing the job
                  right the first time.
                </p>
              </Reveal>

              <Reveal delay={190}>
                <div className="mt-9 hidden lg:block">
                  <ButtonLink href="#contact" variant="outlineLight" size="md">
                    Talk to us
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Reasons */}
          <div className="lg:col-span-7">
            <ul>
              {reasons.map((reason, index) => (
                <Reveal
                  as="li"
                  key={reason.id}
                  delay={index * 70}
                  className="group border-t border-ink/[0.09] last:border-b"
                >
                  <div className="grid grid-cols-[2.5rem_1fr] items-start gap-x-4 py-7 transition-colors duration-500 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6 sm:py-9">
                    <span
                      aria-hidden="true"
                      className="pt-1 text-[0.75rem] tabular-nums tracking-[0.14em] text-silver transition-colors duration-500 group-hover:text-accent"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="type-h3 text-ink">{reason.title}</h3>
                      <p className="type-body mt-3 max-w-[52ch] text-graphite">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={120}>
              <div className="mt-10 lg:hidden">
                <ButtonLink
                  href="#contact"
                  variant="outlineLight"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Talk to us
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
