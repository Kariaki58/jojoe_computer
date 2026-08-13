"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger in milliseconds. */
  delay?: number;
  as?: ElementType;
}

type RevealTagProps = {
  ref?: Ref<HTMLElement>;
  className?: string;
  style?: CSSProperties;
  "data-visible"?: string;
  children?: ReactNode;
};

/**
 * Reveals its children once, on first scroll into view.
 *
 * Visibility is React state rather than a direct DOM write: a re-render would
 * otherwise reset the attribute and re-hide content that had already appeared.
 * Content stays visible without JavaScript (see the <noscript> rule in
 * layout.tsx), and reduced-motion users get it immediately via CSS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const Tag = as as ElementType<RevealTagProps>;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No IntersectionObserver: show everything on the next frame.
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      data-visible={visible ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
