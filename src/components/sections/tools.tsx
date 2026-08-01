import Image from "next/image";
import { Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { toolGroups } from "@/data/content";
import { site } from "@/data/site";

export function Tools() {
  return (
    <section aria-labelledby="tools-heading" className="section-y">
      <Container className="flex flex-col gap-[var(--space-4xl)]">
        <SectionHeading
          id="tools-heading"
          badge={site.tools.badge}
          badgeIcon={Star}
          heading={site.tools.heading}
          body={site.tools.body}
        />

        <Reveal>
          <div className="surface-card grid overflow-hidden rounded-[var(--radius-panel)] lg:grid-cols-3">
            {toolGroups.map((group, gi) => (
              <div
                key={group.title}
                className={[
                  "flex flex-col items-center gap-[var(--space-2xl)] px-[var(--space-2xl)] py-[var(--space-3xl)] text-center lg:px-[var(--space-3xl)] lg:py-[var(--space-4xl)]",
                  gi > 0 ? "border-t border-hairline lg:border-t-0 lg:border-l" : "",
                ].join(" ")}
              >
                <ul className="flex max-w-[340px] flex-wrap items-center justify-center gap-4 sm:gap-5">
                  {group.tools.map((tool) => (
                    <li key={tool.name}>
                      <span
                        title={tool.name}
                        className="flex size-14 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] transition-colors duration-[var(--duration-base)] hover:border-white/30 hover:bg-white/[0.07] sm:size-[62px] lg:size-[var(--size-tech)]"
                      >
                        <Image
                          src={tool.icon}
                          alt={tool.name}
                          width={28}
                          height={28}
                          className="size-6 opacity-90 lg:size-7"
                        />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <h3 className="text-[1.25rem] font-medium text-white sm:text-[1.5rem]">
                    {group.title}
                  </h3>
                  <p className="text-lead text-muted">{group.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
