"use server";

import { createAdminSupabase } from "@/lib/supabase/server";
import type { OrderItem } from "@/lib/supabase/types";

/**
 * Public submission actions.
 *
 * These run on the server with the secret key, which is why there is no public
 * INSERT policy in the database: the browser never writes directly, so the only
 * way into these tables is through the validation below.
 */

export interface ActionResult {
  ok: boolean;
  message?: string;
  reference?: string;
}

const MAX = {
  name: 120,
  email: 200,
  phone: 40,
  service: 80,
  message: 4000,
  note: 1000,
};

function clean(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface EnquiryInput {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}

export async function submitEnquiry(
  input: EnquiryInput,
): Promise<ActionResult> {
  const name = clean(input.name, MAX.name);
  const email = clean(input.email, MAX.email);
  const phone = clean(input.phone, MAX.phone);
  const service = clean(input.service, MAX.service);
  const message = clean(input.message, MAX.message);

  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return { ok: false, message: "Please check the form and try again." };
  }

  const supabase = createAdminSupabase();

  // Not configured yet — the visitor should not see a failure for that.
  // The success state still tells them to call, and the details are logged.
  if (!supabase) {
    console.info("[enquiry] Supabase not configured; submission not stored.", {
      name,
      email,
      service,
    });
    return { ok: true };
  }

  const { error } = await supabase.from("enquiries").insert({
    name,
    email,
    phone: phone || null,
    service: service || null,
    message,
  });

  if (error) {
    console.error("[enquiry] insert failed", error);
    return {
      ok: false,
      message: "We couldn't send that. Please call us instead.",
    };
  }

  return { ok: true };
}

export interface OrderInput {
  customerName: string;
  phone: string;
  note?: string;
  items: { slug: string; quantity: number }[];
}

export interface OrderResult extends ActionResult {
  items?: OrderItem[];
  total?: number;
}

function orderReference(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const salt = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `JJ-${stamp}-${salt}`;
}

/**
 * Records the basket, then hands back the priced items so the client can open
 * WhatsApp with the same content. Prices are re-read from the database rather
 * than trusted from the browser.
 */
export async function submitOrder(input: OrderInput): Promise<OrderResult> {
  const customerName = clean(input.customerName, MAX.name);
  const phone = clean(input.phone, MAX.phone);
  const note = clean(input.note, MAX.note);

  if (!customerName || phone.replace(/\D/g, "").length < 7) {
    return { ok: false, message: "Please add your name and phone number." };
  }

  const requested = (input.items ?? [])
    .filter((item) => typeof item.slug === "string" && item.quantity > 0)
    .slice(0, 50)
    .map((item) => ({
      slug: item.slug,
      quantity: Math.min(Math.floor(item.quantity), 99),
    }));

  if (!requested.length) {
    return { ok: false, message: "Your basket is empty." };
  }

  const reference = orderReference();
  const supabase = createAdminSupabase();

  if (!supabase) {
    console.info("[order] Supabase not configured; order not stored.", {
      reference,
      customerName,
    });
    return { ok: true, reference, items: [], total: 0 };
  }

  const { data: products, error: lookupError } = await supabase
    .from("products")
    .select("slug, name, price")
    .in(
      "slug",
      requested.map((item) => item.slug),
    );

  if (lookupError) {
    console.error("[order] product lookup failed", lookupError);
    return {
      ok: false,
      message: "We couldn't place that order. Please try again.",
    };
  }

  const priced: OrderItem[] = requested.flatMap((item) => {
    const product = products?.find((row) => row.slug === item.slug);
    if (!product) return [];
    return [
      {
        slug: product.slug,
        name: product.name,
        price: product.price ?? null,
        quantity: item.quantity,
      },
    ];
  });

  if (!priced.length) {
    return { ok: false, message: "Those items are no longer available." };
  }

  const total = priced.reduce(
    (sum, item) => sum + (item.price ?? 0) * item.quantity,
    0,
  );

  const { error } = await supabase.from("orders").insert({
    reference,
    customer_name: customerName,
    phone,
    note: note || null,
    items: priced,
    total,
  });

  if (error) {
    console.error("[order] insert failed", error);
    return {
      ok: false,
      message: "We couldn't place that order. Please try again.",
    };
  }

  return { ok: true, reference, items: priced, total };
}
