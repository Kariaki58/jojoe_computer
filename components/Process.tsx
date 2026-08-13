import { processSteps } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section
      id="process"
      className="section-y bg-mist"
      aria-labelledby="process-heading"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Process"
          headingId="process-heading"
          title="Simple from start to finish."
          subtitle="No guesswork and no surprises — just a clear path from the problem to a working machine."
        />

        {/* Vertical rail on mobile, horizontal timeline from md up. */}
        <ol className="mt-14 grid grid-cols-1 sm:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, index) => (
            <Reveal
              as="li"
              key={item.step}
              delay={index * 90}
              className="group relative border-l border-ink/15 pb-11 pl-7 last:pb-0 md:border-l-0 md:border-t md:pb-14 md:pl-0 md:pr-10 md:pt-10 lg:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute left-[-4.5px] top-[0.4375rem] size-[9px] rounded-full bg-accent ring-4 ring-mist md:left-0 md:top-[-4.5px]"
              />

              <span className="block text-[0.75rem] tabular-nums tracking-[0.16em] text-silver">
                {item.step}
              </span>

              <h3 className="type-h3 mt-3.5 max-w-[16ch] text-ink">
                {item.title}
              </h3>

              <p className="type-body mt-3 max-w-[34ch] text-graphite">
                {item.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
