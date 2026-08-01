import Link from "next/link";

import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative pb-10 lg:pb-14">
      {/* Hairline with the glowing mark sitting on it */}
      <div className="relative flex items-center justify-center py-[var(--space-4xl)]">
        <span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent"
        />
        <LogoMark glow className="relative" />
      </div>

      <Container>
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:gap-10 lg:text-left">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {site.footer.legal.map((item, i) => (
              <li key={item.href} className="flex items-center gap-4">
                {i > 0 ? (
                  <span aria-hidden className="text-muted-3">
                    |
                  </span>
                ) : null}
                <Link
                  href={item.href}
                  className="text-meta text-muted transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:gap-x-8">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-lead text-white transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-meta text-muted">{site.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
