"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronsRight, Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projectTotal, projects } from "@/data/content";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Portfolio() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    setPages(Math.max(1, Math.round(node.scrollWidth / Math.max(1, node.clientWidth))));
    setPage(Math.round(node.scrollLeft / Math.max(1, node.clientWidth)));
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    measure();
    const onScroll = () =>
      setPage(Math.round(node.scrollLeft / Math.max(1, node.clientWidth)));
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      node.removeEventListener("scroll", onScroll);
    };
  }, [measure]);

  const go = useCallback((index: number) => {
    const node = scrollerRef.current;
    if (!node) return;
    const clamped = Math.max(0, Math.min(index, Math.round(node.scrollWidth / node.clientWidth) - 1));
    node.scrollTo({
      left: clamped * node.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-32 section-y"
    >
      <Container className="flex flex-col gap-[var(--space-4xl)]">
        <SectionHeading
          id="portfolio-heading"
          badge={site.portfolio.badge}
          badgeIcon={Star}
          heading={site.portfolio.heading}
          body={site.portfolio.body}
        />

        <div
          ref={scrollerRef}
          role="group"
          aria-label="Project carousel"
          className="no-scrollbar -mx-3 flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-3 pt-12"
        >
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className="w-full shrink-0 snap-start px-3 sm:w-1/2 lg:w-1/3"
            >
              <Reveal delay={(i % 3) * 0.08}>
                <article className="group relative flex h-full flex-col">
                  {/* Floating brand badge */}
                  <span className="animate-float absolute -top-11 left-1/2 z-10 block size-[var(--size-project-badge)] -translate-x-1/2">
                    <Image
                      src={project.badge}
                      alt=""
                      width={88}
                      height={88}
                      className="size-full object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
                    />
                  </span>

                  <div className="surface-card flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] pt-[44px]">
                    <div className="relative aspect-[477/380] w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 480px"
                        className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="flex flex-col items-center gap-3 px-[var(--space-xl)] py-[var(--space-2xl)] text-center">
                      <h3 className="text-h4 flex items-center gap-2 font-medium text-white">
                        <a
                          href={project.href}
                          className="flex items-center gap-2 transition-colors hover:text-brand before:absolute before:inset-0 before:content-['']"
                        >
                          {project.title}
                          <ChevronsRight
                            aria-hidden
                            className="size-5 shrink-0 transition-transform duration-[var(--duration-base)] group-hover:translate-x-1 sm:size-6"
                          />
                        </a>
                      </h3>
                      <p className="text-lead text-muted">{project.body}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Carousel controls -------------------------------------- */}
        <div className="flex flex-col items-center gap-6 border-t border-hairline pt-8 sm:flex-row sm:justify-between lg:pt-[var(--space-xl)]">
          <p className="text-lead order-2 text-muted sm:order-1">
            {String(page + 1)} / {projectTotal}
          </p>

          <div className="order-1 flex items-center gap-5 sm:order-2">
            <button
              type="button"
              onClick={() => go(page - 1)}
              disabled={page === 0}
              aria-label="Previous projects"
              className="surface-card inline-flex size-12 items-center justify-center rounded-full text-white transition-[opacity,border-color] hover:border-white/25 disabled:opacity-40 lg:size-[var(--size-control)]"
            >
              <ArrowLeft aria-hidden className="size-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === page}
                  aria-label={`Slide ${i + 1} of ${pages}`}
                  onClick={() => go(i)}
                  className={cn(
                    "size-2 rounded-full transition-colors duration-[var(--duration-base)]",
                    i === page ? "bg-brand" : "bg-white/25 hover:bg-white/50",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(page + 1)}
              disabled={page >= pages - 1}
              aria-label="Next projects"
              className="surface-card inline-flex size-12 items-center justify-center rounded-full text-white transition-[opacity,border-color] hover:border-white/25 disabled:opacity-40 lg:size-[var(--size-control)]"
            >
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>

          <a
            href="#portfolio"
            className="surface-chip text-lead order-3 inline-flex items-center gap-2 rounded-[var(--radius-field)] px-[var(--space-xl)] py-[var(--space-lg)] font-medium text-white transition-colors hover:border-white/25"
          >
            {site.portfolio.viewAll}
            <ArrowRight aria-hidden className="size-5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
