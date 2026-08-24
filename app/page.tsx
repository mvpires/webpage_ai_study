import { MotionConfig } from "framer-motion";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Services />
        <VideoShowcase />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
