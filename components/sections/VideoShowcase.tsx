"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-animation";

const VIDEO_SRC =
  "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4";

export function VideoShowcase() {
  const { ref, scale, opacity, blur } = useScrollReveal();

  return (
    <section id="showreel" className="px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Showreel
        </p>
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
          Real-time rendering, built to hold up under scrutiny.
        </h2>
      </div>

      <motion.div
        ref={ref}
        style={{ scale, opacity, filter: blur }}
        className="mx-auto mt-14 aspect-video w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-secondary shadow-[0_0_80px_-20px_rgba(59,130,246,0.35)]"
      >
        <video
          className="h-full w-full object-cover"
          src={VIDEO_SRC}
          muted
          loop
          playsInline
          autoPlay
          aria-label="Unreal Engine showreel placeholder — replace with a real showreel in public/assets"
        />
      </motion.div>

      <p className="mx-auto mt-4 max-w-5xl text-center font-mono text-xs text-muted">
        Placeholder reel — swap public/assets/showreel.mp4 in when ready.
      </p>
    </section>
  );
}
