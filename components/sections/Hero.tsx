"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { MeshGradient, PulsingBorder } from "@paper-design/shaders-react";
import { Button } from "@/components/ui/button";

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

const RING_LABEL =
  "UNREAL ENGINE • REAL-TIME 3D • ENTERPRISE SIMULATION • UNREAL ENGINE • REAL-TIME 3D • ENTERPRISE SIMULATION •";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const shaderSpeed = prefersReducedMotion ? 0 : 0.3;

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-background"
    >
      <svg className="absolute inset-0 h-0 w-0">
        <defs>
          <filter
            id="hero-text-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <MeshGradient
        className="absolute inset-0 h-full w-full"
        colors={["#050505", "#3b82f6", "#111111", "#050505"]}
        distortion={0.85}
        swirl={0.35}
        grainOverlay={0.05}
        speed={shaderSpeed}
        fit="cover"
      />
      <MeshGradient
        className="absolute inset-0 h-full w-full opacity-30 mix-blend-screen"
        colors={["#050505", "#ffffff", "#3b82f6"]}
        distortion={0.5}
        swirl={0.15}
        speed={shaderSpeed * 0.6}
        fit="cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-69px)] max-w-6xl flex-col justify-end px-6 pb-20 pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              ✨ Real-Time Rendering, Production-Ready
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            <span
              className="mb-2 block text-2xl font-light tracking-wide sm:text-3xl"
              style={{
                background:
                  "linear-gradient(135deg, #ffffff 0%, #3b82f6 50%, #ffffff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "url(#hero-text-glow)",
              }}
            >
              Senior Unreal Engine Developer
            </span>{" "}
            <span className="block">Engineering High-Fidelity</span>{" "}
            <span className="block font-light italic text-white/80">
              Worlds.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Ten years shipping real-time worlds and enterprise simulations in
            Unreal Engine — from cinematic rendering pipelines to interactive
            training systems built to deadline.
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
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden sm:block">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <PulsingBorder
            className="h-[60px] w-[60px] rounded-full"
            colors={["#3b82f6", "#60a5fa", "#a1a1aa", "#ffffff", "#3b82f6"]}
            colorBack="#00000000"
            speed={prefersReducedMotion ? 0 : 1.2}
            roundness={1}
            thickness={0.1}
            softness={0.2}
            intensity={4}
            spots={4}
            spotSize={0.1}
            pulse={0.1}
            smoke={0.4}
            smokeSize={4}
            scale={0.65}
          />

          <motion.svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            style={{ transform: "scale(1.6)" }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 20, repeat: Infinity, ease: "linear" }
            }
          >
            <defs>
              <path
                id="hero-ring-path"
                d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text className="fill-white/70 text-[9px] font-medium">
              <textPath href="#hero-ring-path" startOffset="0%">
                {RING_LABEL}
              </textPath>
            </text>
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
