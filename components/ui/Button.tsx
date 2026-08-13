import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  "primary" | "outlineDark" | "outlineLight" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] " +
  "transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out " +
  "active:scale-[0.975] select-none whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-[0_1px_2px_rgba(8,8,10,0.16)] hover:bg-accent-deep hover:shadow-[0_10px_28px_-10px_rgba(15,98,254,0.7)]",
  outlineDark:
    "border border-white/20 text-white hover:border-white/45 hover:bg-white/[0.07]",
  outlineLight:
    "border border-ink/15 text-ink hover:border-ink/35 hover:bg-ink/[0.035]",
  ghost: "text-ink hover:bg-ink/[0.05]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-[3.25rem] px-7 text-[0.9688rem]",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  external?: boolean;
  "aria-label"?: string;
}

export function ButtonLink({
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </a>
  );
}

interface ActionButtonProps
  extends
    CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      className={cn(
        base,
        variants[variant],
        sizes[size],
        "disabled:pointer-events-none disabled:opacity-55",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
