import {
  Wrench,
  MonitorCog,
  Gauge,
  MemoryStick,
  Wifi,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  /** Stable id — also used as the value in the contact form's service picker. */
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Short, scannable examples shown on hover / in the detail row. */
  highlights: string[];
}

export const services: Service[] = [
  {
    id: "computer-repairs",
    title: "Computer Repairs",
    description:
      "Laptop and desktop diagnosis, troubleshooting, hardware replacement, and repairs.",
    icon: Wrench,
    highlights: ["Screens & keyboards", "Power & charging", "Boot failures"],
  },
  {
    id: "software-os",
    title: "Software & OS Installation",
    description:
      "Operating system installation, software setup, updates, drivers, and configuration.",
    icon: MonitorCog,
    highlights: ["Windows & macOS", "Drivers & updates", "Productivity apps"],
  },
  {
    id: "maintenance",
    title: "Computer Maintenance",
    description:
      "Performance optimization, system cleanup, diagnostics, and preventive maintenance.",
    icon: Gauge,
    highlights: ["Speed clean-up", "Health checks", "Preventive servicing"],
  },
  {
    id: "hardware-upgrades",
    title: "Hardware Upgrades",
    description:
      "RAM, SSD, storage, battery, accessories, and other compatible upgrades.",
    icon: MemoryStick,
    highlights: ["SSD & storage", "Memory upgrades", "Batteries & parts"],
  },
  {
    id: "networking",
    title: "Networking & Setup",
    description:
      "Wi‑Fi, networking, device connectivity, and technology setup.",
    icon: Wifi,
    highlights: ["Wi‑Fi coverage", "Printers & devices", "New workstations"],
  },
  {
    id: "business-it",
    title: "Business IT Support",
    description:
      "Technology support for small businesses and professional environments.",
    icon: Building2,
    highlights: ["Office setups", "Ongoing support", "Staff devices"],
  },
];

/** Options for the contact form's service picker. */
export const serviceOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: "other", label: "Something else / Not sure yet" },
];
