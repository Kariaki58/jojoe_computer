import type { SVGProps } from "react";

/**
 * Brand marks are no longer shipped by lucide-react, so they live here as
 * small, dependency-free inline SVGs that inherit currentColor.
 */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <path
        d="M14.9 8.55h-1.28c-.42 0-.68.26-.68.69v1.4h1.94l-.28 2.05h-1.66v5.02h-2.1v-5.02H9.15v-2.05h1.69V9.02c0-1.62.94-2.57 2.5-2.57h1.56v2.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
