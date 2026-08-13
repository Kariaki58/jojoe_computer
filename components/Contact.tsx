import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { mailtoHref, site, telHref } from "@/data/site";
import { ContactForm, type ServiceOption } from "@/components/ContactForm";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";

export function Contact({
  serviceOptions,
}: {
  serviceOptions: ServiceOption[];
}) {
  return (
    <section
      id="contact"
      className="on-dark relative isolate overflow-hidden bg-ink"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 grid-field opacity-70 mask-fade" />
        <div className="absolute left-[8%] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(15,98,254,0.18),transparent)]" />
      </div>

      <div className="shell section-y">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy + direct actions */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="type-eyebrow flex items-center gap-2.5 text-silver">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Contact
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h2 id="contact-heading" className="type-h2 mt-5 text-white">
                Let&rsquo;s get your technology working again.
              </h2>
            </Reveal>

            <Reveal delay={130}>
              <p className="type-lead mt-6 max-w-md text-white/60">
                Tell us what you need help with and we&rsquo;ll point you in the
                right direction.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <ul className="mt-11 border-t border-white/[0.1]">
                <ContactRow
                  href={telHref}
                  label="Call JoJoe"
                  value={site.phoneDisplay}
                  icon={<Phone className="size-[17px]" strokeWidth={1.7} />}
                />
                <ContactRow
                  href={mailtoHref}
                  label="Send an Email"
                  value={site.email}
                  icon={<Mail className="size-[17px]" strokeWidth={1.7} />}
                />
                <ContactRow
                  href={site.socials.instagram}
                  external
                  label="Message on Instagram"
                  value="@jojoe_computers"
                  icon={<InstagramIcon className="size-[17px]" />}
                />
              </ul>
            </Reveal>

            <Reveal delay={250}>
              <p className="mt-8 text-[0.8125rem] leading-relaxed text-white/40">
                {site.address.street}, {site.address.area}
                <br />
                {site.address.landmark}
              </p>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={140}>
              <ContactForm serviceOptions={serviceOptions} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactRowProps {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  external?: boolean;
}

function ContactRow({ href, label, value, icon, external }: ContactRowProps) {
  return (
    <li className="border-b border-white/[0.1]">
      <a
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : null)}
        className="group flex items-center gap-4 py-5 transition-colors duration-300"
      >
        <span
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-white/70 transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent"
        >
          {icon}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[0.9375rem] font-medium tracking-[-0.012em] text-white">
            {label}
          </span>
          <span className="mt-0.5 block truncate text-[0.8125rem] text-white/45">
            {value}
          </span>
        </span>

        <ArrowUpRight
          className="size-[18px] shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}
