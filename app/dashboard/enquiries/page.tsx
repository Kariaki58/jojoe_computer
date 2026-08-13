import { Inbox } from "lucide-react";
import { updateEnquiryStatus } from "@/app/actions/admin";
import { StatusSelect } from "@/components/dashboard/StatusSelect";
import { formatDateTime } from "@/lib/format";
import { listEnquiries } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In progress" },
  { value: "closed", label: "Closed" },
];

export default async function DashboardEnquiriesPage() {
  const enquiries = await listEnquiries();

  return (
    <>
      <h1 className="type-h2 text-ink">Enquiries</h1>
      <p className="type-body mt-3 max-w-2xl text-graphite">
        Messages sent through the contact form on the website.
      </p>

      {enquiries.length ? (
        <ul className="mt-10 space-y-4">
          {enquiries.map((enquiry) => (
            <li
              key={enquiry.id}
              className="rounded-[6px] border border-ink/[0.09] bg-paper p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[1rem] font-semibold tracking-[-0.02em] text-ink">
                    {enquiry.name}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[0.8125rem] text-graphite">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      {enquiry.email}
                    </a>
                    {enquiry.phone ? (
                      <>
                        <span className="text-ink/20">·</span>
                        <a
                          href={`tel:${enquiry.phone}`}
                          className="underline underline-offset-4 transition-colors hover:text-accent"
                        >
                          {enquiry.phone}
                        </a>
                      </>
                    ) : null}
                  </p>
                  <p className="mt-1 text-[0.75rem] text-silver">
                    {enquiry.service ?? "General enquiry"} ·{" "}
                    {formatDateTime(enquiry.created_at)}
                  </p>
                </div>

                <StatusSelect
                  id={enquiry.id}
                  value={enquiry.status}
                  options={STATUS_OPTIONS}
                  action={updateEnquiryStatus}
                />
              </div>

              <p className="mt-5 whitespace-pre-line border-t border-ink/[0.07] pt-4 text-[0.9375rem] leading-relaxed text-graphite">
                {enquiry.message}
              </p>

              <a
                href={`mailto:${enquiry.email}?subject=${encodeURIComponent(
                  "Re: your enquiry — JoJoe Computer Services",
                )}`}
                className="mt-5 inline-flex h-9 items-center rounded-full border border-ink/[0.14] px-4 text-[0.8125rem] font-medium text-ink transition-colors hover:border-ink/30"
              >
                Reply by email
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[6px] border border-dashed border-ink/[0.16] bg-paper px-6 py-20 text-center">
          <Inbox
            className="mx-auto size-7 text-silver"
            strokeWidth={1.3}
            aria-hidden="true"
          />
          <h2 className="type-h3 mt-5 text-ink">No enquiries yet.</h2>
          <p className="type-body mx-auto mt-3 max-w-sm text-graphite">
            Contact form submissions will appear here.
          </p>
        </div>
      )}
    </>
  );
}
