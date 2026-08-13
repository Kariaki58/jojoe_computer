import {
  AddNew,
  Disclosure,
  ServiceEditor,
  TestimonialEditor,
} from "@/components/dashboard/ContentEditors";
import { Badge } from "@/components/dashboard/fields";
import { listServices, listTestimonials } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function DashboardContentPage() {
  const [services, testimonials] = await Promise.all([
    listServices(),
    listTestimonials(),
  ]);

  return (
    <>
      <h1 className="type-h2 text-ink">Site content</h1>
      <p className="type-body mt-3 max-w-2xl text-graphite">
        The services and testimonials shown on the website. Changes go live as
        soon as you save.
      </p>

      {/* Services */}
      <section className="mt-12" aria-labelledby="services-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="services-heading"
            className="text-[1.125rem] font-semibold tracking-[-0.02em] text-ink"
          >
            Services
          </h2>
          <p className="text-[0.8125rem] text-silver">
            {services.length} {services.length === 1 ? "service" : "services"}
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-[6px] border border-ink/[0.09] bg-paper">
          {services.length ? (
            services.map((service) => (
              <Disclosure
                key={service.id}
                summary={service.title}
                meta={`${service.slug} · order ${service.sort_order}${
                  service.published ? "" : " · draft"
                }`}
              >
                <ServiceEditor service={service} />
              </Disclosure>
            ))
          ) : (
            <p className="p-6 text-[0.875rem] text-silver">
              No services yet. Add one below — until then the website shows the
              built-in defaults.
            </p>
          )}
        </div>

        <div className="mt-4">
          <AddNew label="Add a service">
            <ServiceEditor />
          </AddNew>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-14" aria-labelledby="testimonials-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="testimonials-heading"
            className="text-[1.125rem] font-semibold tracking-[-0.02em] text-ink"
          >
            Testimonials
          </h2>
          <p className="text-[0.8125rem] text-silver">
            {testimonials.length}{" "}
            {testimonials.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        {testimonials.some((entry) => entry.is_sample) ? (
          <p className="mt-4 rounded-[6px] border border-ink/[0.12] bg-paper px-4 py-3 text-[0.8125rem] leading-relaxed text-graphite">
            Some entries are still marked as samples, so the website shows a
            disclaimer under this section. Untick{" "}
            <span className="font-medium text-ink">
              &ldquo;This is a sample&rdquo;
            </span>{" "}
            on each one once it&rsquo;s a genuine, permission-granted review.
          </p>
        ) : null}

        <div className="mt-5 overflow-hidden rounded-[6px] border border-ink/[0.09] bg-paper">
          {testimonials.length ? (
            testimonials.map((testimonial) => (
              <Disclosure
                key={testimonial.id}
                summary={testimonial.name}
                meta={testimonial.quote.slice(0, 80) + "…"}
              >
                <div className="mb-4 flex flex-wrap gap-2">
                  <Badge status={testimonial.published ? "published" : "draft"}>
                    {testimonial.published ? "Live" : "Draft"}
                  </Badge>
                  {testimonial.is_sample ? (
                    <Badge status="in_progress">Sample</Badge>
                  ) : null}
                </div>
                <TestimonialEditor testimonial={testimonial} />
              </Disclosure>
            ))
          ) : (
            <p className="p-6 text-[0.875rem] text-silver">
              No testimonials yet.
            </p>
          )}
        </div>

        <div className="mt-4">
          <AddNew label="Add a testimonial">
            <TestimonialEditor />
          </AddNew>
        </div>
      </section>
    </>
  );
}
