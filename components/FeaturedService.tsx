import { ArrowRight, Cpu } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const symptoms = [
  "Slow, freezing, or unresponsive",
  "Won't power on or boot properly",
  "Overheating or loud fans",
  "Random restarts and crashes",
  "Damaged screen, keyboard, or ports",
  "Poorly configured software and drivers",
];

export function FeaturedService() {
  return (
    <section
      id="diagnosis"
      className="on-dark relative isolate overflow-hidden bg-ink"
      aria-labelledby="featured-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-field opacity-60 mask-fade" />
        <div className="absolute right-[-10%] top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(15,98,254,0.15),transparent)]" />
      </div>

      <div className="shell section-y">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="type-eyebrow flex items-center gap-2.5 text-silver">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Featured service
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h2 id="featured-heading" className="type-h2 mt-5 text-white">
                Bring your computer back to life.
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="type-lead mt-6 max-w-xl text-white/60">
                A slow, unstable, damaged, or badly configured computer is
                usually a symptom, not the problem. We diagnose what is actually
                going wrong across both hardware and software, then recommend
                the right fix — repair, upgrade, reinstall, or reconfigure.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-px sm:grid-cols-2">
                {symptoms.map((symptom) => (
                  <li
                    key={symptom}
                    className="flex items-start gap-3 border-t border-white/[0.08] py-3.5 text-[0.875rem] leading-snug tracking-[-0.01em] text-white/70"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.4375rem] size-1 shrink-0 rounded-full bg-accent"
                    />
                    {symptom}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-11">
                <ButtonLink href="#contact" size="lg">
                  Book a Diagnosis
                  <ArrowRight
                    className="size-[17px] transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={160}>
              <BoardVisual />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative board illustration — pure SVG, no images, no client JS. */
function BoardVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-[22px] border border-white/[0.1] bg-[linear-gradient(155deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))] p-6 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-9">
        <svg
          viewBox="0 0 520 420"
          className="w-full"
          role="presentation"
          focusable="false"
        >
          <defs>
            <linearGradient id="chipFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1a1a22" />
              <stop offset="100%" stopColor="#0b0b0f" />
            </linearGradient>
            <radialGradient id="chipGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0f62fe" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0f62fe" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Traces */}
          <g
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            strokeLinecap="round"
          >
            <path d="M20 90 H120 L150 120 H210" />
            <path d="M20 150 H100 L128 178 H210" />
            <path d="M20 330 H140 L168 302 H210" />
            <path d="M500 100 H400 L372 128 H310" />
            <path d="M500 250 H420 L392 278 H310" />
            <path d="M500 350 H380 L352 322 H310" />
            <path d="M260 20 V90" />
            <path d="M260 330 V400" />
            <path d="M200 20 V60 H160" />
            <path d="M320 400 V360 H370" />
          </g>

          {/* Live accent trace */}
          <path
            d="M20 90 H120 L150 120 H210"
            fill="none"
            stroke="#0f62fe"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="anim-trace"
          />
          <path
            d="M500 250 H420 L392 278 H310"
            fill="none"
            stroke="#0f62fe"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="anim-trace"
            style={{ animationDelay: "2.4s" }}
          />

          {/* Solder pads */}
          <g fill="rgba(255,255,255,0.22)">
            {[90, 150, 330].map((y) => (
              <circle key={`l-${y}`} cx="20" cy={y} r="3" />
            ))}
            {[100, 250, 350].map((y) => (
              <circle key={`r-${y}`} cx="500" cy={y} r="3" />
            ))}
            <circle cx="260" cy="20" r="3" />
            <circle cx="260" cy="400" r="3" />
          </g>

          {/* Chip glow */}
          <circle cx="260" cy="210" r="150" fill="url(#chipGlow)" />

          {/* Chip */}
          <rect
            x="210"
            y="150"
            width="100"
            height="120"
            rx="14"
            fill="url(#chipFill)"
            stroke="rgba(15,98,254,0.45)"
            strokeWidth="1"
          />
          <rect
            x="226"
            y="168"
            width="68"
            height="84"
            rx="8"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
          />

          {/* Chip pins */}
          <g
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {[172, 192, 212, 232, 252].map((y) => (
              <line key={`pl-${y}`} x1="196" y1={y} x2="210" y2={y} />
            ))}
            {[172, 192, 212, 232, 252].map((y) => (
              <line key={`pr-${y}`} x1="310" y1={y} x2="324" y2={y} />
            ))}
          </g>

          {/* Passive components */}
          <g fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.12)">
            <rect x="60" y="230" width="46" height="18" rx="4" />
            <rect x="60" y="258" width="46" height="18" rx="4" />
            <rect x="404" y="150" width="46" height="18" rx="4" />
            <rect x="120" y="60" width="30" height="30" rx="6" />
            <rect x="380" y="330" width="30" height="30" rx="6" />
          </g>
        </svg>

        {/* Status chip */}
        <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
          <span className="flex size-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05]">
            <Cpu className="size-4 text-accent" strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[0.8125rem] font-medium tracking-[-0.01em] text-white">
              Hardware and software checked together
            </p>
            <p className="text-[0.75rem] text-white/45">
              So the real cause gets fixed, not the symptom.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
