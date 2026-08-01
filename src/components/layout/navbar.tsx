"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { Menu } from "lucide-react";

import { MobileMenu } from "@/components/layout/mobile-menu";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { mainNav } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const ids = useMemo(() => mainNav.map((i) => i.id), []);
  const activeId = useActiveSection(ids);

  return (
    <header className="sticky top-0 z-50 w-full" style={{ paddingTop: "var(--nav-top)" }}>
      <Container width="nav">
        <nav
          aria-label="Primary"
          className={cn(
            "flex items-center justify-between gap-4",
            "rounded-[var(--radius-panel)] border border-hairline bg-panel/90 backdrop-blur-xl",
          )}
          style={{
            paddingInline: "var(--space-xl)",
            paddingBlock: "var(--nav-pad-y)",
          }}
        >
          <Logo className="shrink-0" />

          {/* Centre pill — desktop only */}
          <ul
            className="relative hidden items-center rounded-[var(--radius-pill)] border border-hairline lg:flex"
            style={{
              gap: "var(--size-nav-gap)",
              paddingInline: "var(--size-nav-px)",
              paddingBlock: "var(--size-nav-py)",
              backgroundImage:
                "radial-gradient(120% 300% at 12% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 100%)",
            }}
          >
            {mainNav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-lead relative block font-medium transition-colors duration-[var(--duration-base)]",
                      isActive ? "text-white" : "text-muted-2 hover:text-white",
                    )}
                  >
                    {item.label}
                  </a>
                  {isActive ? (
                    <motion.span
                      aria-hidden
                      layoutId={reduce ? undefined : "nav-indicator"}
                      className="absolute -bottom-2 left-1/2 h-0.5 w-[22px] -translate-x-1/2 rounded-full bg-white"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className={cn(
              "text-lead hidden shrink-0 items-center justify-center rounded-[var(--radius-field)]",
              "bg-brand font-medium whitespace-nowrap text-white shadow-brand-inset",
              "transition-[transform,filter] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]",
              "motion-safe:hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex",
            )}
            style={{
              paddingInline: "var(--space-md)",
              paddingBlock: "var(--space-sm)",
            }}
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-field)] bg-brand text-white transition-colors hover:brightness-110 lg:hidden"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </nav>
      </Container>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} activeId={activeId} />
    </header>
  );
}
