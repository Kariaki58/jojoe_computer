import "server-only";

import { createServerSupabase } from "@/lib/supabase/server";
import type {
  CourseRow,
  EnquiryRow,
  OrderRow,
  ProductRow,
  ProjectRow,
  ServiceRow,
  TestimonialRow,
} from "@/lib/supabase/types";

/**
 * Dashboard reads.
 *
 * These use the signed-in admin's own session rather than the secret key, so
 * Row Level Security still applies — a non-admin session simply sees nothing.
 * Unlike the public queries these include unpublished rows.
 */

async function selectAll<T>(
  table: string,
  order: { column: string; ascending: boolean },
): Promise<T[]> {
  const supabase = await createServerSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(order.column, { ascending: order.ascending })
    .returns<T[]>();

  if (error) {
    console.error(`[dashboard] ${table} read failed`, error);
    return [];
  }

  return data ?? [];
}

export function listProducts() {
  return selectAll<ProductRow>("products", {
    column: "sort_order",
    ascending: true,
  });
}

export function listProjects() {
  return selectAll<ProjectRow>("projects", {
    column: "sort_order",
    ascending: true,
  });
}

export function listServices() {
  return selectAll<ServiceRow>("services", {
    column: "sort_order",
    ascending: true,
  });
}

export function listCourses() {
  return selectAll<CourseRow>("courses", {
    column: "sort_order",
    ascending: true,
  });
}

export function listTestimonials() {
  return selectAll<TestimonialRow>("testimonials", {
    column: "sort_order",
    ascending: true,
  });
}

export function listEnquiries() {
  return selectAll<EnquiryRow>("enquiries", {
    column: "created_at",
    ascending: false,
  });
}

export function listOrders() {
  return selectAll<OrderRow>("orders", {
    column: "created_at",
    ascending: false,
  });
}

async function findById<T>(table: string, id: string): Promise<T | null> {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .eq("id", id)
    .maybeSingle<T>();

  if (error) {
    console.error(`[dashboard] ${table} lookup failed`, error);
    return null;
  }

  return data;
}

export function findProduct(id: string) {
  return findById<ProductRow>("products", id);
}

export function findProject(id: string) {
  return findById<ProjectRow>("projects", id);
}

export function findCourse(id: string) {
  return findById<CourseRow>("courses", id);
}

export interface DashboardStats {
  products: number;
  publishedProducts: number;
  projects: number;
  courses: number;
  newEnquiries: number;
  newOrders: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [products, projects, courses, enquiries, orders] = await Promise.all([
    listProducts(),
    listProjects(),
    listCourses(),
    listEnquiries(),
    listOrders(),
  ]);

  return {
    products: products.length,
    publishedProducts: products.filter((product) => product.published).length,
    projects: projects.length,
    courses: courses.filter((course) => course.published).length,
    newEnquiries: enquiries.filter((enquiry) => enquiry.status === "new")
      .length,
    newOrders: orders.filter((order) => order.status === "new").length,
  };
}
