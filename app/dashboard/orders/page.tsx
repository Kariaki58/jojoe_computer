import { ScrollText } from "lucide-react";
import { updateOrderStatus } from "@/app/actions/admin";
import { StatusSelect } from "@/components/dashboard/StatusSelect";
import { formatDateTime, formatPrice } from "@/lib/format";
import { listOrders } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "confirmed", label: "Confirmed" },
  { value: "fulfilled", label: "Fulfilled" },
  { value: "cancelled", label: "Cancelled" },
];

export default async function DashboardOrdersPage() {
  const orders = await listOrders();

  return (
    <>
      <h1 className="type-h2 text-ink">Orders</h1>
      <p className="type-body mt-3 max-w-2xl text-graphite">
        Every basket sent from the shop is recorded here before WhatsApp opens —
        so nothing is lost if the customer never presses send.
      </p>

      {orders.length ? (
        <ul className="mt-10 space-y-4">
          {orders.map((order) => (
            <li
              key={order.id}
              className="rounded-[6px] border border-ink/[0.09] bg-paper p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[1rem] font-semibold tracking-[-0.02em] text-ink">
                    {order.customer_name}
                  </p>
                  <p className="mt-1 text-[0.8125rem] text-graphite">
                    <a
                      href={`tel:${order.phone}`}
                      className="underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      {order.phone}
                    </a>
                    {" · "}
                    <span className="text-silver">
                      {order.reference} · {formatDateTime(order.created_at)}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[1rem] font-semibold tabular-nums text-ink">
                    {order.total > 0 ? formatPrice(order.total) : "To quote"}
                  </span>
                  <StatusSelect
                    id={order.id}
                    value={order.status}
                    options={STATUS_OPTIONS}
                    action={updateOrderStatus}
                  />
                </div>
              </div>

              <ul className="mt-5 border-t border-ink/[0.07] pt-4">
                {order.items.map((item) => (
                  <li
                    key={item.slug}
                    className="flex items-center justify-between gap-4 py-1.5 text-[0.875rem]"
                  >
                    <span className="min-w-0 truncate text-ink">
                      {item.name}
                      <span className="text-silver"> × {item.quantity}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-graphite">
                      {formatPrice(item.price)}
                    </span>
                  </li>
                ))}
              </ul>

              {order.note ? (
                <p className="mt-4 rounded-[6px] bg-mist px-4 py-3 text-[0.875rem] leading-relaxed text-graphite">
                  <span className="font-medium text-ink">Note:</span>{" "}
                  {order.note}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-[6px] border border-dashed border-ink/[0.16] bg-paper px-6 py-20 text-center">
          <ScrollText
            className="mx-auto size-7 text-silver"
            strokeWidth={1.3}
            aria-hidden="true"
          />
          <h2 className="type-h3 mt-5 text-ink">No orders yet.</h2>
          <p className="type-body mx-auto mt-3 max-w-sm text-graphite">
            When someone checks out from the shop, their order lands here.
          </p>
        </div>
      )}
    </>
  );
}
