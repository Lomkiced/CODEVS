"use client";

import { PORTFOLIO_PROJECTS } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { ExternalLink } from "lucide-react";

export function Portfolio() {
  return (
    <SectionWrapper id="portfolio" className="bg-[var(--codevs-dark-secondary)]/30">
      <SectionHeader
        badge="Our Work"
        title="Projects We've"
        titleAccent="Delivered"
        subtitle="11+ production systems deployed for government agencies, educational institutions, and local government units across La Union."
      />

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PORTFOLIO_PROJECTS.map((project, index) => {
          // Make first 2 projects larger
          const isLarge = index < 2;
          return (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] transition-all duration-500 hover:border-opacity-0 ${
                isLarge && index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              } ${isLarge && index === 1 ? "lg:row-span-2" : ""}`}
            >
              {/* Gradient top accent */}
              <div
                className="h-1 w-full transition-all duration-500 group-hover:h-1.5"
                style={{
                  background: `linear-gradient(90deg, ${project.color}, ${project.color}88)`,
                }}
              />

              <div className={`p-6 ${isLarge ? "lg:p-8" : ""} flex flex-col h-full`}>
                {/* Project icon area */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${project.color}15`,
                    color: project.color,
                    border: `1px solid ${project.color}30`,
                  }}
                >
                  {project.name.charAt(0)}
                </div>

                {/* Content */}
                <h3
                  className={`font-bold mb-1 transition-colors duration-300 ${
                    isLarge ? "text-xl lg:text-2xl" : "text-lg"
                  }`}
                  style={{ color: project.color }}
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[var(--codevs-text-muted)] mb-3 font-medium">
                  {project.subtitle}
                </p>
                <p
                  className={`text-sm text-[var(--codevs-text-secondary)] leading-relaxed mb-5 flex-grow ${
                    isLarge ? "" : "line-clamp-3"
                  }`}
                >
                  {project.description}
                </p>

                {/* Client */}
                <p className="text-xs text-[var(--codevs-text-muted)] mb-4">
                  Client:{" "}
                  <span className="text-[var(--codevs-text-secondary)]">
                    {project.client}
                  </span>
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full font-medium"
                      style={{
                        backgroundColor: `${project.color}10`,
                        color: `${project.color}cc`,
                        border: `1px solid ${project.color}20`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Hover icon */}
              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <ExternalLink size={16} className="text-white" />
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
