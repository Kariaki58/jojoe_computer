/**
 * Single source of truth for brand + contact details.
 * Update these values and they propagate across the whole site
 * (navigation, contact section, footer, metadata, structured data).
 */

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: "JoJoe Computer Services",
  shortName: "JoJoe",
  wordmarkSecondary: "Computer Services",
  tagline: "Professional computer services in Port Harcourt.",
  description:
    "Professional computer repairs, maintenance, software installation, upgrades, networking, and IT support in Port Harcourt, Nigeria.",
  url: "https://jojoecomputerservices.com",

  email: "jojoecomputerservices@gmail.com",
  phoneDisplay: "0706 171 1126",
  phoneRaw: "07061711126",

  address: {
    street: "110 Aba Road",
    area: "Garrison, Port Harcourt",
    landmark: "Beside Total Filling Station",
    region: "Rivers State",
    country: "Nigeria",
  },

  socials: {
    instagram: "https://www.instagram.com/jojoe_computers/",
    facebook: "https://www.facebook.com/share/19QJ8xvrL1/",
    directions: "https://share.google/i7syqMPt18MPja2S5",
  },
} as const;

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Service enquiry — JoJoe Computer Services",
)}`;

export const telHref = `tel:${site.phoneRaw}`;

/**
 * Two kinds of entry:
 *   "/path"   — a real route
 *   "/#anchor" — a section on the homepage. Scrolls smoothly when already
 *                there, navigates home first when not.
 */
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Repairs", href: "/repairs" },
  { label: "Shop", href: "/shop" },
  { label: "Training", href: "/training" },
  { label: "Work", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];
