import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Brand assets are cropped from the supplied master file (public/logojojo.png):
 *   logo-mark.png — icon only (177×148). Reads on both light and dark surfaces.
 *   logo-full.png — full horizontal lockup (500×148). Light surfaces only:
 *                   the navy wordmark has too little contrast on near-black.
 */

interface LogoMarkProps {
  className?: string;
  priority?: boolean;
}

export function LogoMark({ className, priority }: LogoMarkProps) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={177}
      height={148}
      priority={priority}
      className={cn("h-8 w-auto", className)}
    />
  );
}

export function LogoLockup({ className, priority }: LogoMarkProps) {
  return (
    <Image
      src="/logo-full.png"
      alt={`${site.name} logo`}
      width={500}
      height={148}
      priority={priority}
      className={cn("h-9 w-auto", className)}
    />
  );
}

interface WordmarkProps {
  /** Controls the colour of the typographic half of the lockup. */
  tone: "light" | "dark";
  className?: string;
  priority?: boolean;
}

/** Icon + typeset name — the lockup used in the navigation and footer. */
export function Wordmark({ tone, className, priority }: WordmarkProps) {
  const onDark = tone === "dark";

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark priority={priority} className="h-7 w-auto sm:h-8" />
      <span className="flex items-baseline gap-2.5">
        <span
          className={cn(
            "text-[1.375rem] font-semibold tracking-[-0.035em] transition-colors duration-500",
            onDark ? "text-white" : "text-ink",
          )}
        >
          JoJoe
        </span>
        <span
          className={cn(
            "hidden text-[0.625rem] font-medium uppercase tracking-[0.18em] transition-colors duration-500 sm:block",
            onDark ? "text-white/55" : "text-graphite",
          )}
        >
          {site.wordmarkSecondary}
        </span>
      </span>
    </span>
  );
}
