import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  badge: string;
  badgeIcon: LucideIcon;
  heading: string;
  body?: ReactNode;
  id?: string;
  className?: string;
  bodyClassName?: string;
};

/**
 * The badge + gradient headline + supporting paragraph block that opens every
 * section of the design.
 */
export function SectionHeading({
  badge,
  badgeIcon: BadgeIcon,
  heading,
  body,
  id,
  className,
  bodyClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("flex flex-col items-center text-center", className)}
      style={{ gap: "var(--space-lg)" }}
    >
      <Reveal>
        <span
          className="surface-chip inline-flex items-center rounded-[var(--radius-field)]"
          style={{
            gap: "var(--space-2xs)",
            paddingInline: "clamp(12px, 0.94vw, 18px)",
            paddingBlock: "var(--space-sm)",
          }}
        >
          <BadgeIcon
            aria-hidden
            className="shrink-0"
            strokeWidth={2}
            style={{ width: "var(--space-lg)", height: "var(--space-lg)" }}
          />
          <span className="text-lead font-medium text-white">{badge}</span>
        </span>
      </Reveal>

      <Reveal
        delay={0.06}
        className="flex w-full flex-col items-center"
        style={{ gap: "var(--space-md)" }}
      >
        <h2 id={id} className="text-h2 text-gradient max-w-[20ch] font-bold text-balance">
          {heading}
        </h2>
        {body ? (
          <p className={cn("text-lead max-w-[70ch] text-muted", bodyClassName)}>{body}</p>
        ) : null}
      </Reveal>
    </div>
  );
}
