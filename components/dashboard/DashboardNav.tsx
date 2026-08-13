"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ExternalLink,
  GraduationCap,
  Inbox,
  LayoutGrid,
  LogOut,
  Package,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", Icon: LayoutGrid, exact: true },
  { href: "/dashboard/products", label: "Products", Icon: Package },
  { href: "/dashboard/projects", label: "Work", Icon: Sparkles },
  { href: "/dashboard/training", label: "Training", Icon: GraduationCap },
  { href: "/dashboard/orders", label: "Orders", Icon: ScrollText },
  { href: "/dashboard/enquiries", label: "Enquiries", Icon: Inbox },
  { href: "/dashboard/content", label: "Site content", Icon: ExternalLink },
];

export function DashboardNav({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.09] bg-paper/95 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="flex h-[60px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-7 w-auto" />
            <span className="hidden text-[0.8125rem] font-medium tracking-[-0.01em] text-ink sm:block">
              Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 text-[0.8125rem] text-graphite transition-colors hover:text-ink sm:inline-flex"
            >
              View site
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Link>

            <span className="hidden max-w-[16rem] truncate text-[0.8125rem] text-silver md:block">
              {email}
            </span>

            <button
              type="button"
              disabled={signingOut}
              onClick={async () => {
                setSigningOut(true);
                await getBrowserSupabase()?.auth.signOut();
                router.replace("/login");
                router.refresh();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/[0.14] px-3.5 py-2 text-[0.8125rem] font-medium text-ink transition-colors hover:border-ink/30 disabled:opacity-50"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>

        <nav aria-label="Dashboard">
          <ul className="-mx-1 flex items-center gap-1 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {links.map(({ href, label, Icon, exact }) => {
              const active = isActive(href, exact);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors duration-300",
                      active
                        ? "bg-ink text-white"
                        : "text-graphite hover:bg-ink/[0.05] hover:text-ink",
                    )}
                  >
                    <Icon className="size-[15px]" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
