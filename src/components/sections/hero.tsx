"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

import { Container } from "@/components/ui/container";
import { LogoMark } from "@/components/ui/logo";
import { socials } from "@/data/socials";
import { site } from "@/data/site";

/**
 * The eight social orbs, in the order of `socials`.
 *
 * `lx` is the Figma position expressed as a percentage of the content column:
 * the design draws them inside a 600px box that sits centred in the 1597px
 * column, so a Figma x of 830 (LinkedIn) is (498.5 + 830) / 1597 ≈ 83.2% —
 * far to the right of the avatar, well outside that 600px box. `x` is the
 * compressed arrangement used below `lg`, where the column is too narrow to
 * hold the real spread. `y` is a percentage of the ring band in both cases.
 */
const ORBIT = [
  { x: 8, lx: 37.5, y: 15.6 }, // twitter  — Figma x 100
  { x: 26, lx: 58.1, y: 0 }, // github   — Figma x 430
  { x: 58, lx: 44.4, y: 0 }, // discord  — Figma x 210
  { x: 76, lx: 51.3, y: 15.6 }, // medium   — Figma x 320
  { x: 86, lx: 83.2, y: 43.8 }, // linkedin — Figma x 830
  { x: 0, lx: 32.5, y: 43.8 }, // instagram— Figma x 20
  { x: 86, lx: 63.1, y: 78.1 }, // dribbble — Figma x 510
  { x: 0, lx: 31.2, y: 78.1 }, // reddit   — Figma x 0
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative"
      // Pulls the glow up behind the sticky navbar. Uses the live navbar
      // height so it stays correct when the bar is resized.
      style={{ marginTop: "calc(-1 * var(--nav-h))", paddingTop: "var(--nav-h)" }}
    >
      <h2 id="hero-heading" className="sr-only">
        {site.brand} — {site.role}
      </h2>

      {/* Purple wash + starfield ------------------------------------- */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[68vw] max-h-[1046px] min-h-[520px] overflow-hidden"
      >
        <div className="glow-top absolute inset-0" />
        <Image
          src="/decor/abstract.svg"
          alt=""
          fill
          priority
          className="scale-[1.35] object-cover opacity-[0.55] mix-blend-screen"
        />
        <span className="absolute -top-[18%] left-[-14%] hidden w-[45%] opacity-50 md:block">
          <Image
            src="/decor/starfield.svg"
            alt=""
            width={685}
            height={575}
            className="h-auto w-full -scale-y-100"
          />
        </span>
        <span className="absolute -top-[18%] right-[-8%] hidden w-[45%] rotate-180 opacity-50 md:block">
          <Image
            src="/decor/starfield.svg"
            alt=""
            width={685}
            height={575}
            className="h-auto w-full"
          />
        </span>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <Container className="relative">
        {/* Avatar + orbiting social ring ----------------------------- */}
        <div className="relative mx-auto mt-10 h-[clamp(260px,23.2vw,445px)] w-full sm:mt-16 lg:mt-20">
          {/* Social ring — spans the whole content column, because the design
              places LinkedIn far outside the avatar cluster. */}
          <div className="absolute inset-x-0 top-0 h-[clamp(190px,16.67vw,320px)]">
            {socials.map((social, i) => {
              const pos = ORBIT[i] ?? { x: 50, lx: 50, y: 50 };
              return (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="orbit-orb surface-orb absolute inline-flex items-center justify-center rounded-full p-3 sm:p-4 lg:p-5"
                  style={
                    {
                      "--x": `${pos.x}%`,
                      "--lx": `${pos.lx}%`,
                      "--y": `${pos.y}%`,
                    } as CSSProperties
                  }
                  initial={reduce ? undefined : { opacity: 0, scale: 0.6 }}
                  animate={reduce ? undefined : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reduce ? undefined : { scale: 1.12, y: -4 }}
                >
                  <Image
                    src={social.icon}
                    alt=""
                    width={30}
                    height={30}
                    className="size-4 sm:size-5 lg:size-[30px]"
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Concentric rings + avatar */}
          <motion.div
            className="absolute top-[26%] left-1/2 -translate-x-1/2"
            initial={reduce ? undefined : { opacity: 0, scale: 0.9 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="surface-orb relative rounded-full border border-white/15 p-4 sm:p-6 lg:p-[30px]">
              <span
                aria-hidden
                className="animate-pulse-ring absolute inset-0 rounded-full border border-white/20"
              />
              <div className="surface-orb rounded-full border border-white/15 p-4 sm:p-6 lg:p-[30px]">
                <div className="surface-orb rounded-full border border-white/15 p-4 sm:p-6 lg:p-[30px]">
                  <div className="relative size-20 overflow-hidden rounded-full border-4 border-white/90 sm:size-28 lg:size-[150px] lg:border-[9px]">
                    <div className="glow-top absolute inset-0" />
                    <Image
                      src="/images/avatar.png"
                      alt={`${site.name}, ${site.role}`}
                      fill
                      priority
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Greeting chip */}
            <motion.p
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-[67px] border border-white/30 bg-white/5 px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap text-white backdrop-blur-[10px] sm:px-6 sm:py-2.5 sm:text-lead"
              initial={reduce ? undefined : { opacity: 0, y: 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {site.greeting}
            </motion.p>
          </motion.div>
        </div>

        {/* Divider with the glowing logo orb ------------------------- */}
        <div className="relative mt-14 flex items-center justify-center sm:mt-20">
          <span
            aria-hidden
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          <motion.span
            className="relative"
            initial={reduce ? undefined : { opacity: 0, scale: 0.7 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <LogoMark glow />
          </motion.span>
        </div>

        {/* About / mission cards ------------------------------------- */}
        <div
          id="about"
          className="grid scroll-mt-40 gap-6 pt-12 pb-20 sm:pt-16 lg:grid-cols-2 lg:gap-[clamp(2rem,14vw,291px)] lg:pt-[50px] lg:pb-[120px]"
        >
          {[
            { title: site.hero.aboutTitle, body: site.hero.aboutBody, corner: "right" as const },
            { title: site.hero.missionTitle, body: site.hero.missionBody, corner: "left" as const },
          ].map((card, i) => (
            <motion.article
              key={card.title}
              className={
                "surface-card flex flex-col items-center gap-5 p-7 text-center sm:gap-[30px] sm:p-10 " +
                (card.corner === "right"
                  ? "rounded-[var(--radius-card)] rounded-tr-[64px] lg:rounded-tr-[100px]"
                  : "rounded-[var(--radius-card)] rounded-tl-[64px] lg:rounded-tl-[100px]")
              }
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-h3 text-gradient font-bold">{card.title}</h3>
              <p className="text-lead text-muted">{card.body}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
