import Image from "next/image";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { companies } from "@/data/content";
import { site } from "@/data/site";

function LogoRow() {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-24 lg:pr-24">
      {companies.map((company) => (
        <span
          key={company.name}
          className="flex h-7 shrink-0 items-center text-white/80"
          style={{ width: company.width * 0.72 }}
        >
          <Image
            src={company.icon}
            alt={company.name}
            width={company.width}
            height={28}
            className="h-6 w-auto object-contain sm:h-7"
          />
        </span>
      ))}
    </div>
  );
}

export function Intro() {
  return (
    <section aria-labelledby="intro-heading" className="section-y">
      <Container className="flex flex-col items-center gap-[var(--space-5xl)]">
        <div className="flex flex-col items-center gap-[var(--space-4xl)]">
          <div className="flex flex-col items-center gap-6 text-center">
            <Reveal>
              <span className="surface-chip inline-flex items-center gap-2 rounded-[var(--radius-field)] px-4 py-3 sm:px-[18px] sm:py-3.5">
                <Star aria-hidden className="size-5 shrink-0 fill-white sm:size-6" />
                <span className="text-lead font-medium text-white">{site.intro.badge}</span>
              </span>
            </Reveal>

            <Reveal delay={0.06} className="flex flex-col items-center gap-5">
              <h2
                id="intro-heading"
                className="text-display text-gradient max-w-[18ch] font-bold text-balance lg:px-[7.81vw]"
              >
                {site.intro.heading}
              </h2>
              <p className="text-lead max-w-[72ch] text-muted">{site.intro.body}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <Button href="#portfolio" variant="secondary">
                {site.intro.secondaryCta}
              </Button>
              <Button href="#contact">{site.intro.primaryCta}</Button>
            </div>
          </Reveal>
        </div>

        {/* Logo marquee ---------------------------------------------- */}
        <Reveal delay={0.05} className="flex w-full flex-col gap-3">
          <p className="text-meta text-center font-medium text-muted-3">
            {site.intro.companiesLabel}
          </p>
          <div className="surface-card relative overflow-hidden rounded-[var(--radius-panel)] py-[var(--space-3xl)]">
            <div className="animate-marquee flex w-max items-center">
              <LogoRow />
              <LogoRow />
              <LogoRow />
              <LogoRow />
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#04041a] to-transparent sm:w-40 lg:w-[394px]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#04041a] to-transparent sm:w-40 lg:w-[394px]"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
