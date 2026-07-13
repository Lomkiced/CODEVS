"use client";

import { TECH_STACK } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

// Simple SVG-based tech icons with brand colors
const TECH_ICONS: Record<string, { color: string; abbr: string }> = {
  React: { color: "#61DAFB", abbr: "Re" },
  "Next.js": { color: "#ffffff", abbr: "Nx" },
  TypeScript: { color: "#3178C6", abbr: "TS" },
  "Node.js": { color: "#339933", abbr: "No" },
  Python: { color: "#3776AB", abbr: "Py" },
  PostgreSQL: { color: "#4169E1", abbr: "Pg" },
  Supabase: { color: "#3FCF8E", abbr: "Sb" },
  Prisma: { color: "#2D3748", abbr: "Pr" },
  "Tailwind CSS": { color: "#06B6D4", abbr: "Tw" },
  "Three.js": { color: "#ffffff", abbr: "3D" },
  Docker: { color: "#2496ED", abbr: "Dk" },
  AWS: { color: "#FF9900", abbr: "AW" },
  Firebase: { color: "#FFCA28", abbr: "Fb" },
  Flutter: { color: "#02569B", abbr: "Fl" },
  Figma: { color: "#F24E1E", abbr: "Fg" },
  Git: { color: "#F05032", abbr: "Gt" },
};

function TechBadge({ name }: { name: string }) {
  const icon = TECH_ICONS[name] || { color: "#00e5ff", abbr: name.slice(0, 2) };

  return (
    <div className="flex items-center gap-3 px-6 py-3 rounded-xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] hover:border-opacity-50 transition-all duration-300 group whitespace-nowrap mx-2">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-transform duration-300 group-hover:scale-110"
        style={{
          backgroundColor: `${icon.color}15`,
          color: icon.color,
          border: `1px solid ${icon.color}30`,
        }}
      >
        {icon.abbr}
      </div>
      <span className="text-sm font-medium text-[var(--codevs-text-secondary)] group-hover:text-[var(--codevs-text-primary)] transition-colors">
        {name}
      </span>
    </div>
  );
}

export function TechStack() {
  const firstRow = TECH_STACK.slice(0, 8);
  const secondRow = TECH_STACK.slice(8);

  return (
    <SectionWrapper id="tech-stack" fullWidth>
      <div className="container-custom">
        <SectionHeader
          badge="Technology"
          title="Our Tech"
          titleAccent="Stack"
          subtitle="We use industry-leading technologies to build robust, scalable, and maintainable software solutions."
        />
      </div>

      {/* Marquee Row 1 */}
      <div className="relative overflow-hidden py-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--codevs-dark)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--codevs-dark)] to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...firstRow, ...firstRow, ...firstRow].map((tech, i) => (
            <TechBadge key={`${tech}-${i}`} name={tech} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (reverse) */}
      <div className="relative overflow-hidden py-4">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--codevs-dark)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--codevs-dark)] to-transparent z-10" />

        <div className="flex animate-marquee-reverse">
          {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map((tech, i) => (
            <TechBadge key={`${tech}-r-${i}`} name={tech} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
