"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navItems, site, telHref } from "@/data/site";
import { LogoLockup, Wordmark } from "@/components/ui/Logo";
import { cn, scrollToId } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  /* Navbar surface changes once the hero starts scrolling away. */
  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* Scrollspy: highlights the section currently in the viewport. */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Mobile panel: lock the page, close on Escape or resize to desktop. */
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const handleNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      event.preventDefault();
      setOpen(false);
      const id = href.replace("#", "");
      setActive(id);
      // Allow the panel to close before scrolling on mobile.
      window.setTimeout(() => scrollToId(id), open ? 180 : 0);
    },
    [open],
  );

  const onLight = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          open
            ? // Solid while the panel is open, so the bar matches it exactly.
              "border-b border-ink/[0.07] bg-paper"
            : scrolled
              ? "border-b border-ink/[0.07] bg-paper/92 backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-transparent bg-transparent",
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>

        <div className="shell">
          <div
            className={cn(
              "flex items-center justify-between transition-[height] duration-500",
              onLight ? "h-[64px] lg:h-[70px]" : "h-[72px] lg:h-[84px]",
            )}
          >
            {/* Wordmark */}
            <a
              href="#home"
              onClick={(event) => handleNavClick(event, "#home")}
              className="group -my-2 py-2"
              aria-label={`${site.name} — home`}
            >
              <Wordmark tone={onLight ? "light" : "dark"} priority />
            </a>

            {/* Desktop navigation */}
            <nav
              aria-label="Primary"
              className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
            >
              <ul className="flex items-center gap-1">
                {navItems.map((item) => {
                  const id = item.href.replace("#", "");
                  const isActive = active === id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(event) => handleNavClick(event, item.href)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "relative rounded-full px-3.5 py-2 text-[0.875rem] tracking-[-0.01em] transition-colors duration-300",
                          onLight
                            ? isActive
                              ? "text-ink"
                              : "text-graphite hover:text-ink"
                            : isActive
                              ? "text-white"
                              : "text-white/60 hover:text-white",
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-3.5 -bottom-px h-px origin-center bg-accent transition-transform duration-500 ease-out",
                            isActive ? "scale-x-100" : "scale-x-0",
                          )}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href={telHref}
                className={cn(
                  "hidden items-center gap-2 rounded-full px-3.5 py-2 text-[0.875rem] transition-colors duration-300 md:inline-flex",
                  onLight
                    ? "text-graphite hover:text-ink"
                    : "text-white/60 hover:text-white",
                )}
              >
                <Phone className="size-[15px]" aria-hidden="true" />
                <span className="tabular-nums">{site.phoneDisplay}</span>
              </a>

              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, "#contact")}
                className={cn(
                  "hidden h-10 items-center rounded-full px-5 text-[0.875rem] font-medium tracking-[-0.01em] transition-all duration-300 active:scale-[0.97] sm:inline-flex",
                  onLight
                    ? "bg-ink text-white hover:bg-ink-raised"
                    : "bg-white text-ink hover:bg-white/90",
                )}
              >
                Get a Service
              </a>

              {/* Mobile trigger */}
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={cn(
                  "-mr-2 inline-flex size-11 items-center justify-center rounded-full transition-colors duration-300 lg:hidden",
                  onLight
                    ? "text-ink hover:bg-ink/[0.06]"
                    : "text-white hover:bg-white/10",
                )}
              >
                {open ? (
                  <X className="size-[22px]" aria-hidden="true" />
                ) : (
                  <Menu className="size-[22px]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/*
        The panel lives outside <header> on purpose: the header's
        backdrop-filter would otherwise become the containing block for this
        fixed element and collapse it to the header's own height.
      */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className="lg:hidden"
      >
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 top-[64px] z-40 overflow-y-auto border-t border-ink/[0.07] bg-paper transition-opacity duration-300",
            open ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <nav aria-label="Mobile" className="shell pb-10 pt-3">
            <ul>
              {navItems.map((item, index) => (
                <li key={item.href} className="border-b border-ink/[0.07]">
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.href)}
                    style={{ transitionDelay: `${90 + index * 45}ms` }}
                    className={cn(
                      "flex items-center justify-between py-5 text-[1.75rem] font-medium tracking-[-0.03em] text-ink transition-all duration-500 ease-out",
                      open
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-[0.6875rem] font-normal tabular-nums tracking-[0.18em] text-silver"
                    >
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{ transitionDelay: "330ms" }}
              className={cn(
                "mt-8 transition-all duration-500 ease-out",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            >
              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, "#contact")}
                className="flex h-[3.25rem] w-full items-center justify-center rounded-full bg-accent text-[0.9688rem] font-medium text-white transition-colors duration-300 hover:bg-accent-deep"
              >
                Get a Service
              </a>

              <a
                href={telHref}
                className="mt-3 flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border border-ink/15 text-[0.9688rem] font-medium text-ink transition-colors duration-300 hover:bg-ink/[0.035]"
              >
                <Phone className="size-4" aria-hidden="true" />
                {site.phoneDisplay}
              </a>

              <div className="mt-10 border-t border-ink/[0.07] pt-8">
                <LogoLockup className="h-8 w-auto" />
                <p className="mt-5 text-[0.8125rem] leading-relaxed text-graphite">
                  {site.address.street}, {site.address.area}
                  <br />
                  {site.address.landmark}
                </p>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
