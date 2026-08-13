"use client";

import { ArrowRight } from "lucide-react";
import { requestService } from "@/lib/serviceRequest";

interface ServiceCtaProps {
  serviceId: string;
  serviceTitle: string;
}

/**
 * Pre-selects the service in the enquiry form, then scrolls to it.
 * Keeps the rest of the services grid as a server component.
 */
export function ServiceCta({ serviceId, serviceTitle }: ServiceCtaProps) {
  return (
    <button
      type="button"
      onClick={() => requestService(serviceId)}
      aria-label={`Enquire about ${serviceTitle}`}
      className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 hover:text-accent"
    >
      Learn more
      <ArrowRight
        className="size-[15px] transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}
