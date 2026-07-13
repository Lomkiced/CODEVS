"use client";

import { PRICING_PLANS } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Check, Sparkles } from "lucide-react";

export function Pricing() {
  return (
    <SectionWrapper id="pricing" className="bg-[var(--codevs-dark-secondary)]/30">
      <SectionHeader
        badge="Pricing"
        title="Transparent"
        titleAccent="Pricing"
        subtitle="Choose a plan that fits your project scope. All plans include source code delivery and deployment support."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-8 transition-all duration-500 ${
              plan.highlighted
                ? "border-2 border-[var(--codevs-cyan)]/40 bg-[var(--codevs-dark-card)] glow-border scale-[1.02] md:scale-105"
                : "border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)]/50 hover:border-[var(--codevs-dark-border)]"
            }`}
          >
            {/* Most Popular badge */}
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--codevs-cyan)] text-[var(--codevs-dark)]">
                  <Sparkles size={12} />
                  Most Popular
                </span>
              </div>
            )}

            {/* Plan header */}
            <div className="text-center mb-8">
              <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
              <div className="mb-2">
                <span
                  className={`text-4xl font-bold ${
                    plan.highlighted ? "gradient-text" : ""
                  }`}
                >
                  {plan.price}
                </span>
              </div>
              <p className="text-xs text-[var(--codevs-text-muted)]">
                {plan.period}
              </p>
              <p className="text-sm text-[var(--codevs-text-secondary)] mt-3">
                {plan.description}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <Check
                    size={16}
                    className={`mt-0.5 flex-shrink-0 ${
                      plan.highlighted
                        ? "text-[var(--codevs-cyan)]"
                        : "text-[var(--codevs-green)]"
                    }`}
                  />
                  <span className="text-[var(--codevs-text-secondary)]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#contact"
              className={`block text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                plan.highlighted
                  ? "bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:bg-[var(--codevs-cyan)]/90"
                  : "border border-[var(--codevs-dark-border)] text-[var(--codevs-text-primary)] hover:border-[var(--codevs-cyan)]/40 hover:bg-[var(--codevs-cyan)]/5"
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
