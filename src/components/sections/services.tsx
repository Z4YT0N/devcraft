import {
  ArrowUpRight,
  Code2,
  Layers,
  LayoutGrid,
  MousePointerClick,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/content";
import { site } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  MousePointerClick,
  Code2,
  ShoppingBag,
  LayoutGrid,
};

/** Glowing rounded-square tile that holds each service icon. */
function IconTile({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="surface-card relative flex size-[var(--size-project-badge)] shrink-0 items-center justify-center overflow-hidden rounded-[24px] sm:size-[110px] lg:size-[var(--size-tile)] lg:rounded-[32px]">
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 60% at 50% 50%, rgba(85,71,235,0.45) 0%, rgba(85,71,235,0) 70%)",
        }}
      />
      <span className="relative flex size-12 items-center justify-center rounded-full border border-white/20 sm:size-14 lg:size-[clamp(56px,3.75vw,72px)]">
        <span
          aria-hidden
          className="absolute inset-[-30%] rounded-full border border-white/10"
        />
        <Icon aria-hidden className="size-5 text-white sm:size-6 lg:size-7" strokeWidth={2} />
      </span>
    </span>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-32 section-y"
    >
      <Container className="flex flex-col gap-[var(--space-4xl)]">
        <SectionHeading
          id="services-heading"
          badge={site.services.badge}
          badgeIcon={Layers}
          heading={site.services.heading}
          body={site.services.body}
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-[var(--space-3xl)]">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Code2;
            return (
              <Reveal key={service.title} delay={(i % 2) * 0.08}>
                <article className="surface-card group flex h-full items-center gap-5 rounded-[var(--radius-panel)] p-5 transition-colors duration-[var(--duration-base)] hover:border-white/20 sm:gap-[var(--space-xl)] sm:p-[var(--space-2xl)] lg:gap-[var(--space-3xl)] lg:p-[var(--space-3xl)]">
                  <IconTile Icon={Icon} />
                  <div className="flex flex-col gap-3 lg:gap-4">
                    <h3 className="text-h4 flex items-center gap-2 font-medium text-white">
                      {service.title}
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-6"
                        strokeWidth={2}
                      />
                    </h3>
                    <p className="text-lead text-muted">{service.body}</p>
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
