import { Reveal } from "@/components/ui/Reveal";

/**
 * PLACEHOLDER COPY — written to be easy to replace.
 * Nothing here claims awards, years in business, staff numbers, client counts,
 * or certifications. Add those only once they can be verified.
 */
const audiences = [
  "Individuals",
  "Students",
  "Professionals",
  "Small businesses",
  "Corporate clients",
  "Organisations",
];

export function About() {
  return (
    <section
      id="about"
      className="section-y bg-paper"
      aria-labelledby="about-heading"
    >
      <div className="shell">
        <Reveal>
          <p className="type-eyebrow flex items-center gap-2.5 text-graphite">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            About JoJoe
          </p>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal delay={60}>
              <h2 id="about-heading" className="type-h2 text-ink">
                Technology should make life easier.
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <blockquote className="mt-10 border-l border-accent/60 pl-6">
                <p className="type-quote text-ink">
                  Most people don&rsquo;t want to think about their computer.
                  They just want it to work.
                </p>
              </blockquote>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-6">
                <p className="type-lead text-graphite">
                  JoJoe Computer Services exists to help people and businesses
                  in Port Harcourt get more from the technology they already
                  own. When a laptop slows down, a system stops booting, or an
                  office needs setting up properly, the goal is the same: get it
                  working, and keep it working.
                </p>
                <p className="type-body text-graphite">
                  We work across the practical side of technology — repairs,
                  upgrades, software and operating system installation,
                  maintenance, networking, and day-to-day technical support.
                  Every job starts with understanding what is actually wrong,
                  then explaining the options in language that makes sense.
                </p>
                <p className="type-body text-graphite">
                  Whether it&rsquo;s one laptop or a room full of workstations,
                  the standard is the same: careful work, clear communication,
                  and a machine you can rely on afterwards.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-12 border-t border-ink/[0.09] pt-8">
                <h3 className="type-eyebrow text-graphite">Who we work with</h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {audiences.map((audience) => (
                    <li
                      key={audience}
                      className="rounded-full border border-ink/[0.12] px-4 py-2 text-[0.8125rem] tracking-[-0.005em] text-ink/75"
                    >
                      {audience}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
