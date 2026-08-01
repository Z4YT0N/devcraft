import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** Fixed px edge length; omit to follow the fluid `--size-mark` track. */
  size?: number;
  glow?: boolean;
};

/** The purple rounded-square mark with the DevCraft cross glyph. */
export function LogoMark({ className, size, glow = false }: LogoMarkProps) {
  const edge = size ? `${size}px` : "var(--size-mark)";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        "border border-[#eae8fc] bg-brand",
        className,
      )}
      style={{
        width: edge,
        height: edge,
        borderRadius: size ? Math.round(size * 0.19) : "19%",
        boxShadow: glow
          ? "0 0 120px 24px rgba(85,71,235,0.5), inset 0 0 20px 12px rgba(255,255,255,0.3)"
          : "inset 0 0 13px 8px rgba(255,255,255,0.3)",
      }}
    >
      <Image
        src="/icons/logo-glyph.svg"
        alt=""
        width={48}
        height={48}
        className="relative"
        style={{ width: "56%", height: "56%" }}
      />
    </span>
  );
}

type LogoProps = {
  className?: string;
  href?: string;
  /** Fixed px size; defaults to the fluid `--size-logo` track (64 at 1920). */
  markSize?: number;
};

/** Mark + wordmark lockup used in the navbar. */
export function Logo({ className, href = "#home", markSize }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${site.brand} — home`}
      className={cn(
        "group inline-flex items-center rounded-[var(--radius-pill)] transition-opacity hover:opacity-90",
        className,
      )}
      style={{ gap: "var(--space-xs)" }}
    >
      {markSize ? (
        <LogoMark size={markSize} />
      ) : (
        <FluidLogoMark />
      )}
      <span
        className="font-extrabold tracking-[-0.01em] whitespace-nowrap text-white"
        style={{ fontSize: "clamp(1.125rem, 1.46vw, 1.75rem)" }}
      >
        {site.brand}
      </span>
    </Link>
  );
}

/** LogoMark that follows the fluid `--size-logo` track. */
function FluidLogoMark() {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] border border-[#eae8fc] bg-brand"
      style={{
        width: "var(--size-logo)",
        height: "var(--size-logo)",
        boxShadow: "inset 0 0 13px 8px rgba(255,255,255,0.3)",
      }}
    >
      <Image
        src="/icons/logo-glyph.svg"
        alt=""
        width={36}
        height={36}
        className="relative"
        style={{ width: "56%", height: "56%" }}
      />
    </span>
  );
}
