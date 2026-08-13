import { MapPin, Star } from "lucide-react";
import { site } from "@/data/site";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TestimonialRow } from "@/lib/supabase/types";

const socialLinks: {
  label: string;
  href: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  { label: "Google Business", href: site.socials.directions, Icon: MapPin },
];

export function Testimonials({
  testimonials,
}: {
  testimonials: TestimonialRow[];
}) {
  if (!testimonials.length) return null;

  /* The disclaimer disappears by itself once every quote is marked genuine. */
  const hasSamples = testimonials.some((testimonial) => testimonial.is_sample);

  return (
    <section
      id="testimonials"
      className="section-y bg-mist"
      aria-labelledby="testimonials-heading"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="Trust"
          headingId="testimonials-heading"
          title="What customers say."
          subtitle="Straightforward service, explained clearly — that's what we aim for on every job."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:mt-20 md:grid-cols-3 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="li"
              key={testimonial.id}
              delay={index * 90}
              className="h-full"
            >
              <figure className="flex h-full flex-col border border-ink/[0.09] bg-paper p-8 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_60px_-32px_rgba(8,8,10,0.35)] lg:p-9">
                <div
                  className="flex items-center gap-1"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, star) => (
                    <Star
                      key={star}
                      className="size-[15px] fill-ink text-ink"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-6 flex-1">
                  <p className="text-[1.0625rem] leading-[1.6] tracking-[-0.012em] text-ink/85">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                <figcaption className="mt-8 border-t border-ink/[0.09] pt-5">
                  <p className="text-[0.9375rem] font-medium tracking-[-0.012em] text-ink">
                    {testimonial.name}
                  </p>
                  {testimonial.context ? (
                    <p className="mt-1 text-[0.8125rem] text-silver">
                      {testimonial.context}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        {hasSamples ? (
          <Reveal delay={120}>
            <p className="mt-6 text-[0.75rem] leading-relaxed text-silver">
              Some entries above are samples shown for layout purposes. Real,
              verified customer feedback will replace them.
            </p>
          </Reveal>
        ) : null}

        {/* Social proof */}
        <Reveal delay={160}>
          <div className="mt-14 flex flex-col gap-6 border-t border-ink/[0.09] pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="type-h3 text-ink">See more of our work.</h3>
              <p className="type-body mt-2 max-w-md text-graphite">
                Follow JoJoe Computer Services for updates, service notes, and
                what we&rsquo;re working on.
              </p>
            </div>

            <ul className="flex flex-wrap items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-ink/[0.12] bg-paper px-4 py-2.5 text-[0.8125rem] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 hover:border-ink/30"
                  >
                    <Icon className="size-4 text-graphite transition-colors duration-300 group-hover:text-accent" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
