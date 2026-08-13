import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Inbox,
  Package,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/dashboard/fields";
import { formatDateTime, formatPrice } from "@/lib/format";
import {
  getDashboardStats,
  listEnquiries,
  listOrders,
} from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const [stats, enquiries, orders] = await Promise.all([
    getDashboardStats(),
    listEnquiries(),
    listOrders(),
  ]);

  const recentEnquiries = enquiries.slice(0, 5);
  const recentOrders = orders.slice(0, 5);

  const cards = [
    {
      label: "Products",
      value: `${stats.publishedProducts}/${stats.products}`,
      hint: "published / total",
      href: "/dashboard/products",
      Icon: Package,
    },
    {
      label: "Work",
      value: String(stats.projects),
      hint: "in the portfolio",
      href: "/dashboard/projects",
      Icon: Sparkles,
    },
    {
      label: "Courses",
      value: String(stats.courses),
      hint: "published",
      href: "/dashboard/training",
      Icon: GraduationCap,
    },
    {
      label: "New orders",
      value: String(stats.newOrders),
      hint: "awaiting confirmation",
      href: "/dashboard/orders",
      Icon: ScrollText,
    },
    {
      label: "New enquiries",
      value: String(stats.newEnquiries),
      hint: "not yet answered",
      href: "/dashboard/enquiries",
      Icon: Inbox,
    },
  ];

  return (
    <>
      <h1 className="type-h2 text-ink">Overview</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Everything customers see on the website is managed from here.
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] bg-ink/[0.09] outline outline-1 outline-ink/[0.09] sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ label, value, hint, href, Icon }) => (
          <li key={label} className="group relative bg-paper p-6">
            <div className="flex items-start justify-between">
              <span className="text-[0.8125rem] font-medium text-graphite">
                {label}
              </span>
              <Icon
                className="size-[18px] text-silver transition-colors group-hover:text-accent"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <p className="mt-5 text-[2rem] font-semibold tabular-nums tracking-[-0.03em] text-ink">
              {value}
            </p>
            <p className="mt-1 text-[0.75rem] text-silver">{hint}</p>

            <Link
              href={href}
              className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink transition-colors group-hover:text-accent after:absolute after:inset-0 after:content-['']"
            >
              Manage
              <ArrowRight
                className="size-[14px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Latest orders"
          href="/dashboard/orders"
          empty="No orders yet. They'll appear here as soon as a customer checks out."
          isEmpty={!recentOrders.length}
        >
          <ul>
            {recentOrders.map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between gap-4 border-t border-ink/[0.07] py-3.5 first:border-t-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-[0.875rem] font-medium text-ink">
                    {order.customer_name}
                  </p>
                  <p className="mt-0.5 text-[0.75rem] text-silver">
                    {order.reference} · {formatDateTime(order.created_at)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[0.8125rem] tabular-nums text-graphite">
                    {order.total > 0 ? formatPrice(order.total) : "—"}
                  </span>
                  <Badge status={order.status}>{order.status}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Latest enquiries"
          href="/dashboard/enquiries"
          empty="No enquiries yet. Messages from the contact form land here."
          isEmpty={!recentEnquiries.length}
        >
          <ul>
            {recentEnquiries.map((enquiry) => (
              <li
                key={enquiry.id}
                className="flex items-center justify-between gap-4 border-t border-ink/[0.07] py-3.5 first:border-t-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-[0.875rem] font-medium text-ink">
                    {enquiry.name}
                  </p>
                  <p className="mt-0.5 truncate text-[0.75rem] text-silver">
                    {enquiry.service ?? "General"} ·{" "}
                    {formatDateTime(enquiry.created_at)}
                  </p>
                </div>
                <Badge status={enquiry.status}>
                  {enquiry.status.replace("_", " ")}
                </Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function Panel({
  title,
  href,
  children,
  empty,
  isEmpty,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
  empty: string;
  isEmpty: boolean;
}) {
  return (
    <section className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[1rem] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h2>
        <Link
          href={href}
          className="text-[0.8125rem] font-medium text-graphite transition-colors hover:text-accent"
        >
          View all
        </Link>
      </div>

      <div className="mt-5">
        {isEmpty ? (
          <p className="py-6 text-[0.875rem] leading-relaxed text-silver">
            {empty}
          </p>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
