import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ctaSocials } from "@/data/socials";
import { site } from "@/data/site";

export function Cta() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative scroll-mt-32 overflow-hidden rounded-[var(--radius-panel)] section-y"
    >
      {/* Purple wash + starfield, mirrored from the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="glow-top absolute inset-0 rotate-180" />
        <Image
          src="/decor/abstract.svg"
          alt=""
          fill
          className="scale-[1.6] rotate-180 object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <Container className="relative flex flex-col items-center gap-[var(--space-2xl)] text-center">
        <Reveal>
          <ul className="flex items-center gap-4 sm:gap-5">
            {ctaSocials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="surface-orb inline-flex size-12 items-center justify-center rounded-full border border-white/15 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hover:-translate-y-1 sm:size-14 lg:size-[var(--size-tech)]"
                >
                  <Image
                    src={social.icon}
                    alt=""
                    width={30}
                    height={30}
                    className="size-5 lg:size-7"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col items-center gap-5">
          <h2 id="cta-heading" className="text-h2 text-gradient font-bold text-balance">
            {site.cta.heading}
          </h2>
          <p className="text-lead max-w-[68ch] text-muted">{site.cta.body}</p>
        </Reveal>

        <Reveal delay={0.14}>
          <Button href={`mailto:${site.email}`}>{site.cta.button}</Button>
        </Reveal>
      </Container>
    </section>
  );
}
