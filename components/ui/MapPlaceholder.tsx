import { MapPin } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Stylised map placeholder.
 *
 * TO REPLACE WITH A REAL MAP: swap the <svg> block below for a Google Maps
 * embed iframe (keep the wrapper, the aspect ratio, and the landmark chip):
 *
 *   <iframe
 *     title="Map showing JoJoe Computer Services, 110 Aba Road, Garrison, Port Harcourt"
 *     src="https://www.google.com/maps/embed?pb=..."
 *     loading="lazy"
 *     referrerPolicy="no-referrer-when-downgrade"
 *     className="absolute inset-0 size-full border-0"
 *   />
 */
export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden border border-ink/[0.09] bg-mist sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[32rem]",
        className,
      )}
    >
      <svg
        viewBox="0 0 640 400"
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Illustrative map of the area around ${site.address.street}, ${site.address.area}`}
      >
        <rect width="640" height="400" fill="#efeff2" />

        {/* City blocks */}
        <g fill="#e6e6ea">
          <rect x="24" y="28" width="150" height="96" rx="3" />
          <rect x="24" y="152" width="150" height="120" rx="3" />
          <rect x="204" y="28" width="120" height="96" rx="3" />
          <rect x="352" y="28" width="180" height="70" rx="3" />
          <rect x="24" y="300" width="196" height="76" rx="3" />
          <rect x="252" y="300" width="150" height="76" rx="3" />
          <rect x="432" y="300" width="184" height="76" rx="3" />
          <rect x="470" y="140" width="146" height="110" rx="3" />
        </g>

        {/* Minor roads */}
        <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M190 10 V390" />
          <path d="M340 10 V390" />
          <path d="M450 10 V390" />
          <path d="M10 140 H630" />
          <path d="M10 288 H630" />
        </g>

        {/* Aba Road — primary route */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M-10 250 C 140 240, 300 200, 420 150 S 600 70, 660 60"
            stroke="#ffffff"
            strokeWidth="26"
          />
          <path
            d="M-10 250 C 140 240, 300 200, 420 150 S 600 70, 660 60"
            stroke="#0f62fe"
            strokeWidth="2"
            strokeOpacity="0.5"
            strokeDasharray="10 12"
          />
        </g>

        {/* Road label, set along the route */}
        <text
          x="120"
          y="238"
          fill="#9a9aa5"
          fontSize="12"
          fontWeight="500"
          fontFamily="var(--font-sans, sans-serif)"
          letterSpacing="0.18em"
          transform="rotate(-12 120 238)"
        >
          ABA ROAD
        </text>
        {/* Location marker */}
        <g transform="translate(302, 192)">
          <circle r="36" fill="#0f62fe" fillOpacity="0.09" />
          <circle r="19" fill="#0f62fe" fillOpacity="0.16" />
          <circle r="7.5" fill="#0f62fe" stroke="#ffffff" strokeWidth="2.5" />
        </g>
      </svg>

      {/* Landmark chip */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 border border-ink/[0.08] bg-paper/90 px-4 py-3.5 backdrop-blur-md sm:right-auto sm:max-w-sm">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/10"
        >
          <MapPin className="size-4 text-accent" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.875rem] font-medium tracking-[-0.012em] text-ink">
            {site.address.street}, {site.address.area}
          </p>
          <p className="truncate text-[0.75rem] text-graphite">
            {site.address.landmark}
          </p>
        </div>
      </div>
    </div>
  );
}
