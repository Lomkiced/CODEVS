"use client";

import { useIntersection } from "@/hooks/use-intersection";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}

export function SectionWrapper({
  id,
  className,
  children,
  fullWidth = false,
}: SectionWrapperProps) {
  const { ref, isIntersecting } = useIntersection({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "section-padding relative transition-all duration-700",
        isIntersecting
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8",
        className
      )}
    >
      {!fullWidth && <div className="container-custom">{children}</div>}
      {fullWidth && children}
    </section>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-16", centered && "text-center")}>
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full border border-[var(--codevs-cyan)]/30 text-[var(--codevs-cyan)] bg-[var(--codevs-cyan)]/5 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
        {title}{" "}
        {titleAccent && <span className="gradient-text">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[var(--codevs-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
