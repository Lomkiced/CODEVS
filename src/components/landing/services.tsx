"use client";

import { SERVICES } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import {
  Globe,
  Smartphone,
  Brain,
  Palette,
  Cloud,
  Lightbulb,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe size={28} />,
  Smartphone: <Smartphone size={28} />,
  Brain: <Brain size={28} />,
  Palette: <Palette size={28} />,
  Cloud: <Cloud size={28} />,
  Lightbulb: <Lightbulb size={28} />,
};

export function Services() {
  return (
    <SectionWrapper id="services">
      <SectionHeader
        badge="What We Do"
        title="Services We"
        titleAccent="Offer"
        subtitle="End-to-end software development services tailored to government agencies, educational institutions, and enterprises."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <div
            key={service.title}
            className="glass-card p-8 group cursor-default"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="w-14 h-14 rounded-xl bg-[var(--codevs-cyan)]/10 border border-[var(--codevs-cyan)]/20 flex items-center justify-center text-[var(--codevs-cyan)] mb-6 group-hover:bg-[var(--codevs-cyan)]/20 group-hover:scale-110 transition-all duration-300">
              {ICON_MAP[service.icon]}
            </div>
            <h3 className="text-lg font-semibold mb-3 text-[var(--codevs-text-primary)] group-hover:text-[var(--codevs-cyan)] transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-sm text-[var(--codevs-text-secondary)] leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
