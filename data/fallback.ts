import type {
  CourseRow,
  ProductRow,
  ProjectRow,
  ServiceRow,
  TestimonialRow,
} from "@/lib/supabase/types";

/**
 * Content the site renders when Supabase is not configured (or is briefly
 * unreachable). It mirrors supabase/04_seed.sql exactly, so connecting the
 * database changes nothing visually — it only makes the content editable.
 *
 * Fixed timestamps keep server and client renders identical.
 */
const STAMP = "2026-01-01T00:00:00.000Z";

const base = { created_at: STAMP, updated_at: STAMP, published: true };

export const fallbackServices: ServiceRow[] = [
  {
    ...base,
    id: "fallback-service-1",
    slug: "computer-repairs",
    title: "Computer Repairs",
    description:
      "Laptop and desktop diagnosis, troubleshooting, hardware replacement, and repairs.",
    highlights: ["Screens & keyboards", "Power & charging", "Boot failures"],
    icon: "wrench",
    sort_order: 10,
  },
  {
    ...base,
    id: "fallback-service-2",
    slug: "software-os",
    title: "Software & OS Installation",
    description:
      "Operating system installation, software setup, updates, drivers, and configuration.",
    highlights: ["Windows & macOS", "Drivers & updates", "Productivity apps"],
    icon: "monitor-cog",
    sort_order: 20,
  },
  {
    ...base,
    id: "fallback-service-3",
    slug: "maintenance",
    title: "Computer Maintenance",
    description:
      "Performance optimization, system cleanup, diagnostics, and preventive maintenance.",
    highlights: ["Speed clean-up", "Health checks", "Preventive servicing"],
    icon: "gauge",
    sort_order: 30,
  },
  {
    ...base,
    id: "fallback-service-4",
    slug: "hardware-upgrades",
    title: "Hardware Upgrades",
    description:
      "RAM, SSD, storage, battery, accessories, and other compatible upgrades.",
    highlights: ["SSD & storage", "Memory upgrades", "Batteries & parts"],
    icon: "memory-stick",
    sort_order: 40,
  },
  {
    ...base,
    id: "fallback-service-5",
    slug: "networking",
    title: "Networking & Setup",
    description:
      "Wi‑Fi, networking, device connectivity, and technology setup.",
    highlights: ["Wi‑Fi coverage", "Printers & devices", "New workstations"],
    icon: "wifi",
    sort_order: 50,
  },
  {
    ...base,
    id: "fallback-service-6",
    slug: "business-it",
    title: "Business IT Support",
    description:
      "Technology support for small businesses and professional environments.",
    highlights: ["Office setups", "Ongoing support", "Staff devices"],
    icon: "building",
    sort_order: 60,
  },
];

const productBase = {
  ...base,
  price: null,
  image_url: null,
  gallery: [] as string[],
  specs: {} as Record<string, string>,
  in_stock: true,
  condition: "New" as const,
};

/**
 * PLACEHOLDER STOCK — every item is a sample. Prices are deliberately null so
 * the site shows "Request price" instead of inventing figures.
 */
export const fallbackProducts: ProductRow[] = [
  {
    ...productBase,
    id: "fallback-product-1",
    slug: "business-laptop",
    name: "Business Laptop",
    summary: "Everyday work laptop, configured and ready to use.",
    description:
      "Sample listing. Replace with a real machine: add the exact model, specification, condition and photos from the dashboard.",
    category: "Laptops",
    brand: "Sample brand",
    featured: true,
    sort_order: 10,
  },
  {
    ...productBase,
    id: "fallback-product-2",
    slug: "desktop-workstation",
    name: "Desktop Workstation",
    summary: "Complete desktop setup for office or home use.",
    description:
      "Sample listing. Replace with a real system, including monitor, keyboard and mouse details if they are included.",
    category: "Desktops",
    brand: "Sample brand",
    featured: true,
    sort_order: 20,
  },
  {
    ...productBase,
    id: "fallback-product-3",
    slug: "ssd-upgrade-kit",
    name: "SSD Upgrade Kit",
    summary: "Solid state drive plus fitting and data transfer.",
    description:
      "Sample listing. Set the capacity and price, and note whether fitting and data migration are included.",
    category: "Storage",
    brand: null,
    featured: true,
    sort_order: 30,
  },
  {
    ...productBase,
    id: "fallback-product-4",
    slug: "laptop-memory",
    name: "Laptop Memory (RAM)",
    summary: "Compatible memory upgrade, fitted and tested.",
    description:
      "Sample listing. Add capacity, speed and the machines it fits.",
    category: "Components",
    brand: null,
    featured: false,
    sort_order: 40,
  },
  {
    ...productBase,
    id: "fallback-product-5",
    slug: "wifi-router",
    name: "Wi‑Fi Router",
    summary: "Router for home or small office coverage.",
    description:
      "Sample listing. Add the model, coverage and whether installation is included.",
    category: "Networking",
    brand: "Sample brand",
    featured: false,
    sort_order: 50,
  },
  {
    ...productBase,
    id: "fallback-product-6",
    slug: "laptop-charger",
    name: "Laptop Charger",
    summary: "Replacement power adapter.",
    description:
      "Sample listing. Add wattage, connector type and compatible models.",
    category: "Accessories",
    brand: null,
    featured: false,
    sort_order: 60,
  },
];

/** PLACEHOLDER WORK — replace with real jobs and photos from the dashboard. */
export const fallbackProjects: ProjectRow[] = [
  {
    ...base,
    id: "fallback-project-0",
    slug: "business-website-build",
    title: "Business Website Build",
    summary:
      "Sample project. A responsive website designed, built and deployed for a local business.",
    body: "Replace this write-up with the real brief: what the client needed, what was built, and what changed for them afterwards.",
    service_type: "Website",
    cover_image: null,
    gallery: [],
    completed_on: null,
    project_url: null,
    client: "Sample client",
    tags: ["Next.js", "TypeScript", "Responsive", "SEO"],
    featured: true,
    sort_order: 5,
  },
  {
    ...base,
    id: "fallback-project-1",
    slug: "office-workstation-setup",
    title: "Office Workstation Setup",
    summary:
      "Sample project. A set of workstations prepared, configured and connected for a small office.",
    body: "Replace this write-up with the real job: what the client needed, what was done, and how it was handed over.",
    service_type: "Setup",
    cover_image: null,
    gallery: [],
    completed_on: null,
    project_url: null,
    client: null,
    tags: [],
    featured: true,
    sort_order: 10,
  },
  {
    ...base,
    id: "fallback-project-2",
    slug: "laptop-board-level-repair",
    title: "Laptop Repair & Recovery",
    summary:
      "Sample project. A laptop diagnosed, repaired and returned to full working order.",
    body: "Replace this write-up with the real fault, the diagnosis and the repair carried out.",
    service_type: "Repair",
    cover_image: null,
    gallery: [],
    completed_on: null,
    project_url: null,
    client: null,
    tags: [],
    featured: true,
    sort_order: 20,
  },
  {
    ...base,
    id: "fallback-project-3",
    slug: "wifi-coverage-install",
    title: "Wi‑Fi Coverage Installation",
    summary:
      "Sample project. Network equipment installed and tuned for reliable coverage across a building.",
    body: "Replace this write-up with the real site, the coverage problem and the solution installed.",
    service_type: "Networking",
    cover_image: null,
    gallery: [],
    completed_on: null,
    project_url: null,
    client: null,
    tags: [],
    featured: true,
    sort_order: 30,
  },
];

/**
 * PLACEHOLDER COURSES — mirrors supabase/05_training_and_portfolio.sql.
 * The outlines describe what is taught and make no claim about certification,
 * job placement or graduate numbers.
 */
export const fallbackCourses: CourseRow[] = [
  {
    ...base,
    id: "fallback-course-1",
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    summary:
      "Learn to build and deploy complete web applications, from the first line of HTML to a live site.",
    description:
      "A practical, project-based course. You build real things as you go rather than only following along, and you finish with work you can show. Bring a laptop; we will help you set it up properly on day one.",
    outline: [
      "How the web works: browsers, servers, HTTP and hosting",
      "HTML and CSS: structure, layout, and responsive design",
      "JavaScript fundamentals: logic, the DOM, and debugging",
      "React and Next.js: components, state, routing and rendering",
      "TypeScript: safer code and fewer runtime surprises",
      "Databases and APIs: Postgres, Supabase, authentication and access rules",
      "Git and GitHub: version control and working with others",
      "Deployment: taking a project live and keeping it running",
      "Final project: plan, build and ship an application end to end",
    ],
    duration: "Placeholder duration — set your own",
    format: "Hybrid",
    level: "Beginner",
    price: null,
    image_url: null,
    featured: true,
    sort_order: 10,
  },
  {
    ...base,
    id: "fallback-course-2",
    slug: "online-marketing",
    title: "Online Marketing",
    summary:
      "Get a business found and followed online — social media, content, search and paid ads that actually convert.",
    description:
      "Built around how businesses in Port Harcourt really sell online. You work on a live business account through the course, so what you learn is applied immediately rather than left in a notebook.",
    outline: [
      "Marketing foundations: audience, offer and positioning",
      "Building a brand presence on Instagram, Facebook and WhatsApp",
      "Content that sells: photos, captions, and a posting rhythm you can keep",
      "WhatsApp Business: catalogues, broadcasts and customer conversations",
      "Search basics: getting found on Google and Google Business Profile",
      "Paid ads: budgets, targeting, and reading the results honestly",
      "Analytics: which numbers matter and which ones are noise",
      "Running a campaign start to finish, then reviewing what worked",
    ],
    duration: "Placeholder duration — set your own",
    format: "Hybrid",
    level: "Beginner",
    price: null,
    image_url: null,
    featured: true,
    sort_order: 20,
  },
];

/**
 * PLACEHOLDER CONTENT — not real customer reviews.
 * is_sample keeps the disclaimer visible under the testimonials section.
 */
export const fallbackTestimonials: TestimonialRow[] = [
  {
    ...base,
    id: "fallback-testimonial-1",
    quote:
      "JoJoe made the entire process simple. They diagnosed the issue quickly and explained exactly what needed to be done.",
    name: "Customer Name",
    context: "Sample testimonial · Laptop repair",
    rating: 5,
    is_sample: true,
    sort_order: 10,
  },
  {
    ...base,
    id: "fallback-testimonial-2",
    quote:
      "The upgrade was handled properly and my system feels completely different to use. Clear communication from start to finish.",
    name: "Customer Name",
    context: "Sample testimonial · Hardware upgrade",
    rating: 5,
    is_sample: true,
    sort_order: 20,
  },
  {
    ...base,
    id: "fallback-testimonial-3",
    quote:
      "They set up the computers for our office and walked our team through everything. Straightforward and professional.",
    name: "Customer Name",
    context: "Sample testimonial · Business setup",
    rating: 5,
    is_sample: true,
    sort_order: 30,
  },
];
