import dynamic from "next/dynamic";
import { Hero } from "@/components/landing/hero";
import { Services } from "@/components/landing/services";
import { Portfolio } from "@/components/landing/portfolio";
import { AboutTeam } from "@/components/landing/about-team";
import { Testimonials } from "@/components/landing/testimonials";
import { TechStack } from "@/components/landing/tech-stack";
import { Pricing } from "@/components/landing/pricing";
import { ContactForm } from "@/components/landing/contact-form";
import { Footer } from "@/components/landing/footer";

// Lazy load 3D canvas — no SSR
const CanvasProvider = dynamic(
  () => import("@/components/three/canvas-provider"),
  { ssr: false }
);

export default function LandingPage() {
  return (
    <>
      {/* 3D Canvas — persistent, fixed behind content */}
      <CanvasProvider />

      {/* Page Content */}
      <div className="relative z-10">
        <Hero />
        <Services />
        <Portfolio />
        <AboutTeam />
        <Testimonials />
        <TechStack />
        <Pricing />
        <ContactForm />
        <Footer />
      </div>
    </>
  );
}
