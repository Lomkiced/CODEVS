"use client";

import { useState, useEffect } from "react";
import { TESTIMONIALS } from "@/lib/constants";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prev = () => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => goTo((current + 1) % TESTIMONIALS.length);

  return (
    <SectionWrapper
      id="testimonials"
      className="bg-[var(--codevs-dark-secondary)]/30"
    >
      <SectionHeader
        badge="Testimonials"
        title="What Our Clients"
        titleAccent="Say"
        subtitle="Trusted by government agencies, educational institutions, and local government units."
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Quote icon */}
        <Quote
          size={48}
          className="absolute -top-4 left-0 text-[var(--codevs-cyan)]/10"
        />

        {/* Testimonial card */}
        <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[var(--codevs-cyan)]/5 rounded-full blur-3xl" />

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: TESTIMONIALS[current].rating }).map(
              (_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-[var(--codevs-amber)] fill-[var(--codevs-amber)]"
                />
              )
            )}
          </div>

          {/* Quote */}
          <blockquote className="text-lg md:text-xl text-[var(--codevs-text-primary)] leading-relaxed mb-8 font-medium italic">
            &ldquo;{TESTIMONIALS[current].quote}&rdquo;
          </blockquote>

          {/* Author */}
          <div>
            <p className="font-semibold text-[var(--codevs-text-primary)]">
              {TESTIMONIALS[current].name}
            </p>
            <p className="text-sm text-[var(--codevs-text-muted)]">
              {TESTIMONIALS[current].role}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[var(--codevs-dark-border)] flex items-center justify-center text-[var(--codevs-text-secondary)] hover:border-[var(--codevs-cyan)] hover:text-[var(--codevs-cyan)] transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-8 bg-[var(--codevs-cyan)]"
                    : "w-2 bg-[var(--codevs-dark-border)] hover:bg-[var(--codevs-text-muted)]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[var(--codevs-dark-border)] flex items-center justify-center text-[var(--codevs-text-secondary)] hover:border-[var(--codevs-cyan)] hover:text-[var(--codevs-cyan)] transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
