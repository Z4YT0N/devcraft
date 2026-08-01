import dynamic from "next/dynamic";

import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Services } from "@/components/sections/services";

/** Below-the-fold sections are split out of the initial bundle. */
const Expertise = dynamic(() =>
  import("@/components/sections/expertise").then((m) => m.Expertise),
);
const Portfolio = dynamic(() =>
  import("@/components/sections/portfolio").then((m) => m.Portfolio),
);
const Tools = dynamic(() => import("@/components/sections/tools").then((m) => m.Tools));
const Faq = dynamic(() => import("@/components/sections/faq").then((m) => m.Faq));
const Cta = dynamic(() => import("@/components/sections/cta").then((m) => m.Cta));

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Expertise />
      <Portfolio />
      <Tools />
      <Faq />
      <Cta />
    </>
  );
}
