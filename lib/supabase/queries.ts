import "server-only";

import {
  fallbackCourses,
  fallbackProducts,
  fallbackProjects,
  fallbackServices,
  fallbackTestimonials,
} from "@/data/fallback";
import { createPublicSupabase } from "@/lib/supabase/server";
import type {
  CourseRow,
  ProductRow,
  ProjectRow,
  ServiceRow,
  TestimonialRow,
} from "@/lib/supabase/types";

/**
 * Public read layer.
 *
 * Every fetcher degrades to the seed content in data/fallback.ts if Supabase
 * is unconfigured or the query fails, so a database problem never takes the
 * marketing site down — visitors still see services, stock and contact details.
 */
/**
 * Rows can arrive from a database whose schema is older than this code — for
 * example before supabase/05_training_and_portfolio.sql has been run. Missing
 * columns come back undefined, so every array and nullable field is normalised
 * here, once, rather than defended against in each component.
 */
function normaliseService(row: ServiceRow): ServiceRow {
  return { ...row, highlights: row.highlights ?? [] };
}

function normaliseProduct(row: ProductRow): ProductRow {
  return {
    ...row,
    gallery: row.gallery ?? [],
    specs: row.specs ?? {},
    price: row.price ?? null,
    image_url: row.image_url ?? null,
  };
}

function normaliseProject(row: ProjectRow): ProjectRow {
  return {
    ...row,
    gallery: row.gallery ?? [],
    tags: row.tags ?? [],
    project_url: row.project_url ?? null,
    client: row.client ?? null,
    cover_image: row.cover_image ?? null,
  };
}

function normaliseCourse(row: CourseRow): CourseRow {
  return {
    ...row,
    outline: row.outline ?? [],
    price: row.price ?? null,
    image_url: row.image_url ?? null,
  };
}

/** Supabase query builders are thenable rather than real Promises. */
type QueryResult<T> = PromiseLike<{
  data: T[] | null;
  error: { message: string } | null;
}>;

async function withFallback<T>(
  label: string,
  run: () => QueryResult<T>,
  fallback: T[],
): Promise<T[]> {
  try {
    const result = await run();
    if (result.error) {
      console.warn(
        `[supabase] ${label}: ${result.error.message} — using fallback`,
      );
      return fallback;
    }
    /*
     * An empty result is a real answer, not a failure: once the database is
     * connected, deleting every row must actually empty the section. Falling
     * back here would resurrect the seed content and make deletion look broken.
     */
    return result.data ?? [];
  } catch (error) {
    console.warn(`[supabase] ${label} failed — using fallback`, error);
    return fallback;
  }
}

export async function getServices(): Promise<ServiceRow[]> {
  const supabase = createPublicSupabase();
  if (!supabase) return fallbackServices;

  return (
    await withFallback<ServiceRow>(
      "getServices",
      () =>
        supabase
          .from("services")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true })
          .returns<ServiceRow[]>(),
      fallbackServices,
    )
  ).map(normaliseService);
}

interface ProductQuery {
  featuredOnly?: boolean;
  category?: string;
  limit?: number;
}

export async function getProducts({
  featuredOnly,
  category,
  limit,
}: ProductQuery = {}): Promise<ProductRow[]> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    let rows = fallbackProducts;
    if (featuredOnly) rows = rows.filter((row) => row.featured);
    if (category) rows = rows.filter((row) => row.category === category);
    return limit ? rows.slice(0, limit) : rows;
  }

  return (
    await withFallback<ProductRow>(
      "getProducts",
      () => {
        let query = supabase
          .from("products")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false });

        if (featuredOnly) query = query.eq("featured", true);
        if (category) query = query.eq("category", category);
        if (limit) query = query.limit(limit);

        return query.returns<ProductRow[]>();
      },
      fallbackProducts.slice(0, limit ?? fallbackProducts.length),
    )
  ).map(normaliseProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductRow | null> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    return fallbackProducts.find((row) => row.slug === slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle<ProductRow>();

    if (error) throw new Error(error.message);
    // Connected and answered: "no row" means deleted or unpublished, so this
    // is a genuine 404. Falling back to a seed item sharing the slug would
    // make deleted content look undeletable.
    return data ? normaliseProduct(data) : null;
  } catch (error) {
    console.warn("[supabase] getProductBySlug failed — using fallback", error);
    return fallbackProducts.find((row) => row.slug === slug) ?? null;
  }
}

export async function getProjects(limit?: number): Promise<ProjectRow[]> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    return limit ? fallbackProjects.slice(0, limit) : fallbackProjects;
  }

  return (
    await withFallback<ProjectRow>(
      "getProjects",
      () => {
        const query = supabase
          .from("projects")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true });

        return (limit ? query.limit(limit) : query).returns<ProjectRow[]>();
      },
      limit ? fallbackProjects.slice(0, limit) : fallbackProjects,
    )
  ).map(normaliseProject);
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectRow | null> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    return fallbackProjects.find((row) => row.slug === slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle<ProjectRow>();

    if (error) throw new Error(error.message);
    // Connected and answered: "no row" means deleted or unpublished, so this
    // is a genuine 404. Falling back to a seed item sharing the slug would
    // make deleted content look undeletable.
    const row = data;
    return row ? normaliseProject(row) : null;
  } catch (error) {
    console.warn("[supabase] getProjectBySlug failed — using fallback", error);
    return fallbackProjects.find((row) => row.slug === slug) ?? null;
  }
}

export async function getTestimonials(): Promise<TestimonialRow[]> {
  const supabase = createPublicSupabase();
  if (!supabase) return fallbackTestimonials;

  return withFallback<TestimonialRow>(
    "getTestimonials",
    () =>
      supabase
        .from("testimonials")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true })
        .returns<TestimonialRow[]>(),
    fallbackTestimonials,
  );
}

export async function getCourses(featuredOnly?: boolean): Promise<CourseRow[]> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    return featuredOnly
      ? fallbackCourses.filter((course) => course.featured)
      : fallbackCourses;
  }

  return (
    await withFallback<CourseRow>(
      "getCourses",
      () => {
        const query = supabase
          .from("courses")
          .select("*")
          .eq("published", true)
          .order("sort_order", { ascending: true });

        return (featuredOnly ? query.eq("featured", true) : query).returns<
          CourseRow[]
        >();
      },
      fallbackCourses,
    )
  ).map(normaliseCourse);
}

export async function getCourseBySlug(slug: string): Promise<CourseRow | null> {
  const supabase = createPublicSupabase();

  if (!supabase) {
    return fallbackCourses.find((course) => course.slug === slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle<CourseRow>();

    if (error) throw new Error(error.message);
    // Connected and answered: "no row" means deleted or unpublished, so this
    // is a genuine 404. Falling back to a seed item sharing the slug would
    // make deleted content look undeletable.
    const row = data;
    return row ? normaliseCourse(row) : null;
  } catch (error) {
    console.warn("[supabase] getCourseBySlug failed — using fallback", error);
    return fallbackCourses.find((course) => course.slug === slug) ?? null;
  }
}

/** Distinct types present in the portfolio, for the Work filter bar. */
export async function getProjectTypes(): Promise<string[]> {
  const projects = await getProjects();
  return [...new Set(projects.map((project) => project.service_type))].sort();
}

/** Distinct categories present in the catalogue, for the shop filter bar. */
export async function getProductCategories(): Promise<string[]> {
  const products = await getProducts();
  return [...new Set(products.map((product) => product.category))].sort();
}
