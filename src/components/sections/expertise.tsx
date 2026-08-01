import {
  BarChart3,
  Briefcase,
  Code2,
  Columns3,
  LayoutGrid,
  Settings,
  Star,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { expertise } from "@/data/content";
import { site } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  Code2,
  Briefcase,
  BarChart3,
  Settings,
  Columns3,
  LayoutGrid,
};

/** Circular icon badge with the crosshair tick marks from the design. */
function CrosshairIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="relative flex size-[60px] shrink-0 items-center justify-center lg:size-[var(--size-crosshair)]">
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          backgroundImage:
            "radial-gradient(70% 70% at 50% 50%, rgba(85,71,235,0.55) 0%, rgba(85,71,235,0) 72%)",
        }}
      />
      <span className="absolute inset-0 rounded-full border border-white/15" />
      {/* four tick marks */}
      {[
        "left-1/2 top-0 h-2 w-px -translate-x-1/2",
        "left-1/2 bottom-0 h-2 w-px -translate-x-1/2",
        "top-1/2 left-0 w-2 h-px -translate-y-1/2",
        "top-1/2 right-0 w-2 h-px -translate-y-1/2",
      ].map((pos) => (
        <span key={pos} aria-hidden className={`absolute bg-white/40 ${pos}`} />
      ))}
      <Icon aria-hidden className="relative size-5 text-white lg:size-6" strokeWidth={2} />
    </span>
  );
}

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading" className="section-y">
      <Container className="flex flex-col gap-[var(--space-4xl)]">
        <SectionHeading
          id="expertise-heading"
          badge={site.expertise.badge}
          badgeIcon={Star}
          heading={site.expertise.heading}
          body={site.expertise.body}
        />

        {/* Horizon line under the heading, as in the design */}
        <div
          aria-hidden
          className="h-px w-full bg-gradient-to-r from-transparent via-brand/60 to-transparent"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-[var(--space-3xl)] lg:gap-y-[var(--space-xl)]">
          {expertise.map((item, i) => {
            const Icon = icons[item.icon] ?? Code2;
            return (
              <Reveal key={item.title} delay={(i % 2) * 0.06}>
                <article className="surface-card flex h-full items-start gap-5 rounded-[var(--radius-panel)] p-6 transition-colors duration-[var(--duration-base)] hover:border-white/20 sm:gap-[var(--space-xl)] sm:p-[var(--space-2xl)] lg:gap-[var(--space-xl)] lg:p-[var(--space-2xl)]">
                  <CrosshairIcon Icon={Icon} />
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-[1.125rem] font-medium text-white sm:text-[1.375rem]">
                      {item.title}
                    </h3>
                    <p className="text-lead text-muted">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
