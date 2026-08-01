import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-[var(--radius-field)] " +
  "font-medium whitespace-nowrap transition-[transform,background-color,box-shadow,opacity] " +
  "duration-[var(--duration-base)] ease-[var(--ease-out-soft)] " +
  "motion-safe:hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white shadow-brand-inset hover:brightness-110",
  secondary: "surface-chip text-white hover:border-white/20",
  ghost: "text-muted-2 hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-5 py-3.5 text-[0.9375rem] sm:text-lead",
  md: "px-6 py-4 text-lead sm:px-6 sm:py-[18px]",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type AsLink = StyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof StyleProps> & { href: string };
type AsButton = StyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof StyleProps> & { href?: never };

export type ButtonProps = AsLink | AsButton;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);

    if (isExternal) {
      const externalProps = href.startsWith("http")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};
      return (
        <a href={href} className={classes} {...externalProps} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
