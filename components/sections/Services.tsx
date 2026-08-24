"use client";

import { motion, type Variants } from "framer-motion";
import { Gamepad2, Building2 } from "lucide-react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Gamepad2,
    title: "Game Development",
    description:
      "End-to-end Unreal Engine development for titles that need to ship at AAA fidelity and enterprise-grade stability.",
    tags: ["C++", "Blueprint", "Optimization"],
  },
  {
    icon: Building2,
    title: "Consulting",
    description:
      "Technical leadership for studios and enterprises adopting Unreal Engine for games, simulation, or real-time visualization.",
    tags: ["Architecture Audits", "Pipeline Engineering", "Training"],
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Enterprise Offers
        </p>
        <h2 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">
          Two ways to bring high-fidelity Unreal Engine work to your team.
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {services.map(({ icon: Icon, title, description, tags }) => (
            <motion.div key={title} variants={item}>
              <Card className="h-full transition-colors hover:border-accent/40">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15">
                  <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="mt-3">
                  {description}
                </CardDescription>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
