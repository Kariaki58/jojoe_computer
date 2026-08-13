/** Row shapes for the tables created in supabase/01_schema.sql. */

export type ProductCondition = "New" | "Refurbished" | "Used";
export type EnquiryStatus = "new" | "in_progress" | "closed";
export type OrderStatus = "new" | "confirmed" | "fulfilled" | "cancelled";

export interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  icon: string;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  description: string | null;
  price: number | null;
  category: string;
  brand: string | null;
  condition: ProductCondition;
  image_url: string | null;
  gallery: string[];
  specs: Record<string, string>;
  in_stock: boolean;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export type CourseFormat = "In person" | "Online" | "Hybrid";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface CourseRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string | null;
  /** One module per entry. */
  outline: string[];
  duration: string | null;
  format: CourseFormat;
  level: CourseLevel;
  price: number | null;
  image_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string | null;
  service_type: string;
  cover_image: string | null;
  gallery: string[];
  completed_on: string | null;
  /** Live URL — websites and web apps only. */
  project_url: string | null;
  client: string | null;
  tags: string[];
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TestimonialRow {
  id: string;
  quote: string;
  name: string;
  context: string | null;
  rating: number;
  is_sample: boolean;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface EnquiryRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  message: string;
  status: EnquiryStatus;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  slug: string;
  name: string;
  price: number | null;
  quantity: number;
}

export interface OrderRow {
  id: string;
  reference: string;
  customer_name: string;
  phone: string;
  note: string | null;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  channel: string;
  created_at: string;
  updated_at: string;
}
