"use client";

import { TEAM_MEMBERS } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Code2, Users } from "lucide-react";

export function AboutTeam() {
  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* About Text */}
        <div>
          <SectionHeader
            badge="About Us"
            title="Driven by Code,"
            titleAccent="Powered by Purpose"
            centered={false}
          />
          <div className="space-y-4 text-[var(--codevs-text-secondary)] leading-relaxed">
            <p>
              CODEVS is an elite software development agency specializing in
              building production-grade systems for government agencies,
              educational institutions, and local government units.
            </p>
            <p>
              Based in La Union, Philippines, we&apos;ve delivered 11+
              mission-critical platforms — from financial disbursement
              monitoring to agricultural management systems — each built
              with security, scalability, and user experience at the core.
            </p>
            <p>
              Our team combines deep technical expertise with a genuine
              understanding of institutional needs, delivering software that
              doesn&apos;t just work — it transforms operations.
            </p>
          </div>

          {/* Quick stats */}
          <div className="flex gap-8 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[var(--codevs-cyan)]/10 border border-[var(--codevs-cyan)]/20 flex items-center justify-center text-[var(--codevs-cyan)]">
                <Code2 size={22} />
              </div>
              <div>
                <div className="text-xl font-bold">11+</div>
                <div className="text-xs text-[var(--codevs-text-muted)]">
                  Systems Deployed
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[var(--codevs-blue)]/10 border border-[var(--codevs-blue)]/20 flex items-center justify-center text-[var(--codevs-blue)]">
                <Users size={22} />
              </div>
              <div>
                <div className="text-xl font-bold">5+</div>
                <div className="text-xs text-[var(--codevs-text-muted)]">
                  Partner Organizations
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-2 gap-4">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={index}
              className="glass-card p-6 text-center group"
            >
              {/* Avatar placeholder */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--codevs-cyan)]/20 to-[var(--codevs-blue)]/20 border border-[var(--codevs-cyan)]/20 flex items-center justify-center text-lg font-bold text-[var(--codevs-cyan)] group-hover:scale-110 transition-transform duration-300">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h4 className="font-semibold text-sm mb-1">{member.name}</h4>
              <p className="text-xs text-[var(--codevs-cyan)] font-medium mb-2">
                {member.role}
              </p>
              <p className="text-xs text-[var(--codevs-text-muted)] leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
