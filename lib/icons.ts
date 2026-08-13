import {
  Building2,
  Cpu,
  Gauge,
  HardDrive,
  Laptop,
  MemoryStick,
  MonitorCog,
  Network,
  Printer,
  ShieldCheck,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * Services store an icon *key* in the database (a component can't be stored in
 * a column). Anything unrecognised falls back to the wrench, so a typo in the
 * dashboard can never break a page.
 */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  wrench: Wrench,
  "monitor-cog": MonitorCog,
  gauge: Gauge,
  "memory-stick": MemoryStick,
  wifi: Wifi,
  building: Building2,
  laptop: Laptop,
  cpu: Cpu,
  "hard-drive": HardDrive,
  network: Network,
  printer: Printer,
  shield: ShieldCheck,
};

export const SERVICE_ICON_KEYS = Object.keys(SERVICE_ICONS);

export function resolveServiceIcon(key: string | null | undefined): LucideIcon {
  if (!key) return Wrench;
  return SERVICE_ICONS[key] ?? Wrench;
}
