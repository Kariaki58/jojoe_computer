export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** Role / context line shown under the name. */
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

/**
 * PLACEHOLDER CONTENT — not real customer reviews.
 * These are sample entries used to demonstrate the layout. Replace each
 * object below with genuine, permission-granted customer feedback before
 * the site goes live, and remove the disclaimer in components/Testimonials.tsx
 * once real reviews are in place.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    quote:
      "JoJoe made the entire process simple. They diagnosed the issue quickly and explained exactly what needed to be done.",
    name: "Customer Name",
    context: "Sample testimonial · Laptop repair",
    rating: 5,
  },
  {
    id: "sample-2",
    quote:
      "The upgrade was handled properly and my system feels completely different to use. Clear communication from start to finish.",
    name: "Customer Name",
    context: "Sample testimonial · Hardware upgrade",
    rating: 5,
  },
  {
    id: "sample-3",
    quote:
      "They set up the computers for our office and walked our team through everything. Straightforward and professional.",
    name: "Customer Name",
    context: "Sample testimonial · Business setup",
    rating: 5,
  },
];
