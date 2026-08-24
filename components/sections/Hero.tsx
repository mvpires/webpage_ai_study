"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BlueprintPortrait } from "@/components/BlueprintPortrait";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-grid-pattern bg-[length:48px_48px] px-6 pb-24 pt-20 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/40 to-background" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 md:order-1"
        >
          <motion.p
            variants={item}
            className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent"
          >
            Senior Unreal Engine Developer · 10 Years
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance text-5xl font-bold leading-[1.05] text-white sm:text-6xl"
          >
            Engineering High-Fidelity Worlds.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Senior Unreal Engine Developer with 10 years of expertise in Game
            Development and Enterprise Simulation.
          </motion.p>

          <motion.div
            variants={item}
            data-testid="hero-ctas"
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#contact">
              <Button size="default" variant="primary">
                Get a Technical Consultation
              </Button>
            </a>
            <a href="#services">
              <Button size="default" variant="outline">
                View Portfolio
              </Button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative order-1 mx-auto aspect-[6/7] w-full max-w-sm md:order-2"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-full bg-accent/25 blur-3xl"
          />
          <BlueprintPortrait />
        </motion.div>
      </div>
    </section>
  );
}
