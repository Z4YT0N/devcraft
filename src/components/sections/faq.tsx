"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Minus, Plus, Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/content";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function FaqItem({
  q,
  a,
  open,
  onToggle,
  index,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  const reduce = useReducedMotion();
  const id = useId();

  return (
    <div
      className={cn(
        "surface-card relative overflow-hidden rounded-[var(--radius-card)] transition-colors duration-[var(--duration-base)]",
        open ? "border-white/20" : "hover:border-white/15",
      )}
    >
      {/* Accent bar on the leading edge */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-4 left-0 w-[3px] rounded-full transition-colors duration-[var(--duration-base)]",
          open ? "bg-brand" : "bg-brand/40",
        )}
      />
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-trigger`}
          className="flex w-full items-center justify-between gap-5 px-[var(--space-xl)] py-[var(--space-xl)] text-left sm:px-[var(--space-2xl)]"
        >
          <span className="text-[1.0625rem] font-medium text-white sm:text-[1.375rem]">{q}</span>
          <span className="surface-card inline-flex size-10 shrink-0 items-center justify-center rounded-full sm:size-[var(--size-faq-toggle)]">
            {open ? (
              <Minus aria-hidden className="size-4 text-white sm:size-5" />
            ) : (
              <Plus aria-hidden className="size-4 text-white sm:size-5" />
            )}
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={reduce ? undefined : { height: 0, opacity: 0 }}
            animate={reduce ? undefined : { height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-[var(--space-xl)] pb-[var(--space-xl)] sm:px-[var(--space-2xl)]">
              <span aria-hidden className="mb-5 block h-px w-full bg-white/10" />
              <p className="text-lead text-muted">{a}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <span className="sr-only">{`Question ${index + 1}`}</span>
    </div>
  );
}

export function Faq() {
  // The design opens the first item of each column.
  const [openLeft, setOpenLeft] = useState<number | null>(0);
  const [openRight, setOpenRight] = useState<number | null>(3);

  const left = faqs.filter((_, i) => i % 2 === 0);
  const right = faqs.filter((_, i) => i % 2 === 1);

  return (
    <section aria-labelledby="faq-heading" className="section-y">
      <Container className="flex flex-col gap-[var(--space-4xl)]">
        <SectionHeading
          id="faq-heading"
          badge={site.faq.badge}
          badgeIcon={Star}
          heading={site.faq.heading}
          body={site.faq.body}
        />

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-x-[var(--space-3xl)] lg:gap-y-[var(--space-md)]">
          <div className="flex flex-col gap-5">
            {left.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05}>
                <FaqItem
                  {...item}
                  index={i}
                  open={openLeft === i}
                  onToggle={() => setOpenLeft(openLeft === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
          <div className="flex flex-col gap-5">
            {right.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05}>
                <FaqItem
                  {...item}
                  index={i}
                  open={openRight === i}
                  onToggle={() => setOpenRight(openRight === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
