"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/auth";
import { createAdminSupabase } from "@/lib/supabase/server";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import { slugify } from "@/lib/format";

/**
 * Dashboard write actions.
 *
 * Every one of these begins with requireAdmin(): the secret-key client below
 * bypasses Row Level Security, so authorisation has to be enforced here.
 *
 * There are no database triggers in this project, so `updated_at` is written
 * explicitly on each update.
 */

export interface AdminResult {
  ok: boolean;
  message?: string;
  id?: string;
  url?: string;
}

function now() {
  return new Date().toISOString();
}

function text(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function optionalText(form: FormData, key: string): string | null {
  const value = text(form, key);
  return value.length ? value : null;
}

function bool(form: FormData, key: string): boolean {
  return form.get(key) === "on" || form.get(key) === "true";
}

function int(form: FormData, key: string, fallback = 0): number {
  const parsed = Number.parseInt(text(form, key), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function decimal(form: FormData, key: string): number | null {
  const raw = text(form, key).replace(/,/g, "");
  if (!raw) return null;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function list(form: FormData, key: string): string[] {
  return text(form, key)
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/** Revalidates every surface that can show catalogue or content changes. */
function revalidatePublic() {
  revalidatePath("/", "layout");
  revalidatePath("/shop");
  revalidatePath("/projects");
  revalidatePath("/repairs");
  revalidatePath("/training");
}

function notConfigured(): AdminResult {
  return {
    ok: false,
    message:
      "Supabase isn't connected. Add SUPABASE_SERVICE_ROLE_KEY to .env.local.",
  };
}

// ---------------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------------

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
];
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function uploadMedia(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Choose an image first." };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { ok: false, message: "Use a JPG, PNG, WebP, AVIF or GIF image." };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, message: "That image is larger than 10 MB." };
  }

  const folder = text(form, "folder") || "uploads";
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const name = `${folder}/${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${extension}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(name, file, { contentType: file.type, upsert: false });

  if (error) {
    console.error("[uploadMedia]", error);
    return { ok: false, message: error.message };
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(name);

  return { ok: true, url: publicUrl };
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export async function saveProduct(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const id = optionalText(form, "id");
  const name = text(form, "name");
  if (!name) return { ok: false, message: "A name is required." };

  const payload = {
    name,
    slug: slugify(text(form, "slug") || name),
    summary: optionalText(form, "summary"),
    description: optionalText(form, "description"),
    price: decimal(form, "price"),
    category: text(form, "category") || "Accessories",
    brand: optionalText(form, "brand"),
    condition: text(form, "condition") || "New",
    image_url: optionalText(form, "image_url"),
    gallery: list(form, "gallery"),
    in_stock: bool(form, "in_stock"),
    featured: bool(form, "featured"),
    published: bool(form, "published"),
    sort_order: int(form, "sort_order"),
    updated_at: now(),
  };

  const query = id
    ? supabase
        .from("products")
        .update(payload)
        .eq("id", id)
        .select("id")
        .single()
    : supabase.from("products").insert(payload).select("id").single();

  const { data, error } = await query;

  if (error) {
    console.error("[saveProduct]", error);
    return {
      ok: false,
      message:
        error.code === "23505"
          ? "Another product already uses that web address (slug)."
          : error.message,
    };
  }

  revalidatePublic();
  return { ok: true, id: data?.id };
}

export async function deleteProduct(id: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  revalidatePublic();
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export async function saveProject(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const id = optionalText(form, "id");
  const title = text(form, "title");
  if (!title) return { ok: false, message: "A title is required." };

  const summary = text(form, "summary");
  if (!summary) return { ok: false, message: "A short summary is required." };

  const payload = {
    title,
    slug: slugify(text(form, "slug") || title),
    summary,
    body: optionalText(form, "body"),
    service_type: text(form, "service_type") || "Repair",
    cover_image: optionalText(form, "cover_image"),
    gallery: list(form, "gallery"),
    completed_on: optionalText(form, "completed_on"),
    project_url: optionalText(form, "project_url"),
    client: optionalText(form, "client"),
    tags: list(form, "tags"),
    featured: bool(form, "featured"),
    published: bool(form, "published"),
    sort_order: int(form, "sort_order"),
    updated_at: now(),
  };

  const query = id
    ? supabase
        .from("projects")
        .update(payload)
        .eq("id", id)
        .select("id")
        .single()
    : supabase.from("projects").insert(payload).select("id").single();

  const { data, error } = await query;

  if (error) {
    console.error("[saveProject]", error);
    return {
      ok: false,
      message:
        error.code === "23505"
          ? "Another project already uses that web address (slug)."
          : error.message,
    };
  }

  revalidatePublic();
  return { ok: true, id: data?.id };
}

export async function deleteProject(id: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  revalidatePublic();
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export async function saveService(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const id = optionalText(form, "id");
  const title = text(form, "title");
  if (!title) return { ok: false, message: "A title is required." };

  const payload = {
    title,
    slug: slugify(text(form, "slug") || title),
    description: text(form, "description"),
    highlights: list(form, "highlights"),
    icon: text(form, "icon") || "wrench",
    sort_order: int(form, "sort_order"),
    published: bool(form, "published"),
    updated_at: now(),
  };

  const query = id
    ? supabase
        .from("services")
        .update(payload)
        .eq("id", id)
        .select("id")
        .single()
    : supabase.from("services").insert(payload).select("id").single();

  const { data, error } = await query;

  if (error) {
    console.error("[saveService]", error);
    return { ok: false, message: error.message };
  }

  revalidatePublic();
  return { ok: true, id: data?.id };
}

export async function deleteService(id: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  revalidatePublic();
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export async function saveTestimonial(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const id = optionalText(form, "id");
  const quote = text(form, "quote");
  const name = text(form, "name");

  if (!quote || !name) {
    return { ok: false, message: "A quote and a name are both required." };
  }

  const rating = Math.min(Math.max(int(form, "rating", 5), 1), 5);

  const payload = {
    quote,
    name,
    context: optionalText(form, "context"),
    rating,
    // Leaving this on keeps the "sample testimonials" disclaimer visible.
    is_sample: bool(form, "is_sample"),
    published: bool(form, "published"),
    sort_order: int(form, "sort_order"),
    updated_at: now(),
  };

  const query = id
    ? supabase
        .from("testimonials")
        .update(payload)
        .eq("id", id)
        .select("id")
        .single()
    : supabase.from("testimonials").insert(payload).select("id").single();

  const { data, error } = await query;

  if (error) {
    console.error("[saveTestimonial]", error);
    return { ok: false, message: error.message };
  }

  revalidatePublic();
  return { ok: true, id: data?.id };
}

export async function deleteTestimonial(id: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  revalidatePublic();
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Courses (training)
// ---------------------------------------------------------------------------

export async function saveCourse(form: FormData): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const id = optionalText(form, "id");
  const title = text(form, "title");
  if (!title) return { ok: false, message: "A title is required." };

  const summary = text(form, "summary");
  if (!summary) return { ok: false, message: "A short summary is required." };

  const payload = {
    title,
    slug: slugify(text(form, "slug") || title),
    summary,
    description: optionalText(form, "description"),
    outline: list(form, "outline"),
    duration: optionalText(form, "duration"),
    format: text(form, "format") || "In person",
    level: text(form, "level") || "Beginner",
    price: decimal(form, "price"),
    image_url: optionalText(form, "image_url"),
    featured: bool(form, "featured"),
    published: bool(form, "published"),
    sort_order: int(form, "sort_order"),
    updated_at: now(),
  };

  const query = id
    ? supabase.from("courses").update(payload).eq("id", id).select("id").single()
    : supabase.from("courses").insert(payload).select("id").single();

  const { data, error } = await query;

  if (error) {
    console.error("[saveCourse]", error);
    return {
      ok: false,
      message:
        error.code === "23505"
          ? "Another course already uses that web address (slug)."
          : error.message,
    };
  }

  revalidatePublic();
  return { ok: true, id: data?.id };
}

export async function deleteCourse(id: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase.from("courses").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  revalidatePublic();
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Enquiries & orders
// ---------------------------------------------------------------------------

const ENQUIRY_STATUSES = ["new", "in_progress", "closed"];
const ORDER_STATUSES = ["new", "confirmed", "fulfilled", "cancelled"];

export async function updateEnquiryStatus(
  id: string,
  status: string,
): Promise<AdminResult> {
  await requireAdmin();

  if (!ENQUIRY_STATUSES.includes(status)) {
    return { ok: false, message: "Unknown status." };
  }

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase
    .from("enquiries")
    .update({ status, updated_at: now() })
    .eq("id", id);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/dashboard/enquiries");
  return { ok: true };
}

export async function updateOrderStatus(
  id: string,
  status: string,
): Promise<AdminResult> {
  await requireAdmin();

  if (!ORDER_STATUSES.includes(status)) {
    return { ok: false, message: "Unknown status." };
  }

  const supabase = createAdminSupabase();
  if (!supabase) return notConfigured();

  const { error } = await supabase
    .from("orders")
    .update({ status, updated_at: now() })
    .eq("id", id);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/dashboard/orders");
  return { ok: true };
}
