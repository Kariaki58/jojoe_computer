import { site } from "@/data/site";
import { formatPrice } from "@/lib/format";
import type { OrderItem } from "@/lib/supabase/types";

/**
 * wa.me needs the number in full international format, digits only.
 * The configured value wins; otherwise the local number is converted using the
 * standard Nigerian rule (drop the leading 0, prefix the 234 country code).
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER to override.
 */
export function whatsappNumber(): string {
  const configured = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
    /\D/g,
    "",
  );
  if (configured) return configured;

  const local = site.phoneRaw.replace(/\D/g, "");
  return local.startsWith("0") ? `234${local.slice(1)}` : local;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}`;
}

interface OrderMessageInput {
  reference: string;
  customerName: string;
  phone: string;
  note?: string;
  items: OrderItem[];
  total: number;
}

/** The message the customer sends. Mirrors the order stored in the database. */
export function buildOrderMessage({
  reference,
  customerName,
  phone,
  note,
  items,
  total,
}: OrderMessageInput): string {
  const lines = [
    `Hello ${site.shortName}, I'd like to order:`,
    "",
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} × ${item.quantity} — ${formatPrice(item.price)}`,
    ),
    "",
    total > 0
      ? `Estimated total: ${formatPrice(total)}`
      : "Please confirm the prices.",
    "",
    `Name: ${customerName}`,
    `Phone: ${phone}`,
  ];

  if (note?.trim()) {
    lines.push(`Note: ${note.trim()}`);
  }

  lines.push("", `Order reference: ${reference}`);

  return lines.join("\n");
}
