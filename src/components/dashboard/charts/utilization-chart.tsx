"use client";

// Placeholder for NIVO Bar chart
export function UtilizationChart() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-[var(--codevs-dark-border)] rounded-xl bg-[var(--codevs-dark-secondary)]/30">
      <div className="w-12 h-12 mb-3 rounded-full bg-[var(--codevs-green)]/10 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--codevs-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="20" x2="12" y2="10"></line>
          <line x1="18" y1="20" x2="18" y2="4"></line>
          <line x1="6" y1="20" x2="6" y2="16"></line>
        </svg>
      </div>
      <p className="text-sm font-medium text-[var(--codevs-text-secondary)]">Team Utilization Chart</p>
      <p className="text-xs text-[var(--codevs-text-muted)] mt-1">Requires @nivo/bar</p>
    </div>
  );
}
