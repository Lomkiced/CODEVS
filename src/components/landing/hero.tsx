"use client";

import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-radial-glow opacity-60" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--codevs-cyan)]/20 bg-[var(--codevs-cyan)]/5 mb-8 animate-fade-in-up">
            <div className="w-2 h-2 rounded-full bg-[var(--codevs-cyan)] animate-glow-pulse" />
            <span className="text-sm text-[var(--codevs-text-secondary)] font-medium">
              Elite Software Development Agency
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            We Build{" "}
            <span className="gradient-text">Elite</span>
            <br />
            Digital Products
          </h1>

          {/* Subtext */}
          <p
            className="text-lg md:text-xl text-[var(--codevs-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            From government platforms to enterprise systems — we architect,
            design, and ship production-grade software that transforms
            organizations.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:gap-3 transition-all duration-300"
            >
              Start a Project
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl border border-[var(--codevs-dark-border)] text-[var(--codevs-text-primary)] hover:border-[var(--codevs-cyan)]/40 hover:bg-[var(--codevs-cyan)]/5 transition-all duration-300"
            >
              View Our Work
            </a>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 mt-20 max-w-lg mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">
                11+
              </div>
              <div className="text-xs text-[var(--codevs-text-muted)] mt-1 uppercase tracking-wider">
                Projects
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">
                5+
              </div>
              <div className="text-xs text-[var(--codevs-text-muted)] mt-1 uppercase tracking-wider">
                Clients
              </div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold gradient-text">
                100%
              </div>
              <div className="text-xs text-[var(--codevs-text-muted)] mt-1 uppercase tracking-wider">
                Delivery Rate
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a
          href="#services"
          className="flex flex-col items-center gap-2 text-[var(--codevs-text-muted)] hover:text-[var(--codevs-cyan)] transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={20} />
        </a>
      </div>
    </section>
  );
}
