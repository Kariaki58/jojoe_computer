"use client";

import { useEffect, useRef, useState } from "react";
import { HardDrive, ShieldCheck, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

interface DiagnosticRow {
  label: string;
  value: string;
  meter: number;
  accent?: boolean;
}

/** Illustrative UI only — the panel is decorative and hidden from assistive tech. */
const rows: DiagnosticRow[] = [
  { label: "Storage", value: "SSD upgrade available", meter: 46 },
  { label: "Memory", value: "8 GB installed", meter: 58 },
  { label: "Thermals", value: "Within range", meter: 74 },
  { label: "System health", value: "Optimised", meter: 94, accent: true },
];

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  /* Gentle scroll parallax. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const progress = Math.min(window.scrollY / 900, 1);
        setOffset(progress * -46);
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

  /* Barely-there pointer tilt, desktop pointers only. */
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: y * -3, y: x * 4 });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[560px] [perspective:1600px] lg:max-w-none"
      style={{ transform: `translate3d(0, ${offset}px, 0)` }}
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -inset-x-16 -top-24 h-[420px] bg-[radial-gradient(closest-side,rgba(15,98,254,0.24),transparent)] blur-[6px]" />

      <div
        className="relative transition-transform duration-500 ease-out [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Console */}
        <div className="relative overflow-hidden rounded-[22px] border border-white/[0.12] bg-white/[0.045] p-2.5 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
          <div className="relative overflow-hidden rounded-[14px] border border-white/[0.08] bg-[linear-gradient(160deg,#131318_0%,#0a0a0d_58%)]">
            {/* Scan sweep */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-[linear-gradient(180deg,transparent,rgba(15,98,254,0.16),transparent)] anim-sweep" />

            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent anim-dot" />
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-white/70">
                  Diagnostics
                </span>
              </div>
              <span className="text-[0.6875rem] tracking-[0.04em] text-white/35">
                Laptop · Workstation
              </span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/[0.05]">
              {rows.map((row, index) => (
                <div key={row.label} className="px-5 py-[1.125rem]">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[0.8125rem] tracking-[-0.01em] text-white/50">
                      {row.label}
                    </span>
                    <span
                      className={cn(
                        "text-[0.8125rem] tracking-[-0.01em]",
                        row.accent ? "text-accent" : "text-white/85",
                      )}
                    >
                      {row.value}
                    </span>
                  </div>
                  <div className="mt-3 h-px w-full bg-white/[0.08]">
                    <div
                      className={cn(
                        "h-px anim-meter",
                        row.accent ? "bg-accent" : "bg-white/45",
                      )}
                      style={{
                        width: `${row.meter}%`,
                        animationDelay: `${320 + index * 130}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Panel footer */}
            <div className="flex items-center gap-2.5 border-t border-white/[0.07] px-5 py-4">
              <ShieldCheck className="size-[15px] text-white/45" />
              <span className="text-[0.75rem] tracking-[-0.01em] text-white/45">
                Recommendation prepared before any work begins
              </span>
            </div>
          </div>
        </div>

        {/* Floating detail chips */}
        <div className="anim-float absolute -right-3 -top-6 hidden items-center gap-2.5 rounded-full border border-white/[0.12] bg-ink-raised/80 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex lg:-right-8">
          <span className="flex size-7 items-center justify-center rounded-full bg-white/[0.07]">
            <HardDrive className="size-[14px] text-white/80" />
          </span>
          <span className="text-[0.75rem] font-medium tracking-[-0.01em] text-white/85">
            SSD Upgrade
          </span>
        </div>

        <div
          className="anim-float absolute -bottom-6 -left-3 hidden items-center gap-2.5 rounded-full border border-white/[0.12] bg-ink-raised/80 py-2.5 pl-3 pr-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex lg:-left-10"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-white/[0.07]">
            <Wifi className="size-[14px] text-white/80" />
          </span>
          <span className="text-[0.75rem] font-medium tracking-[-0.01em] text-white/85">
            Wi‑Fi &amp; Network Setup
          </span>
        </div>
      </div>
    </div>
  );
}
