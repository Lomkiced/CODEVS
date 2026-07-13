"use client";

// Placeholder for NIVO Line chart
export function RevenueChart() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-[var(--codevs-dark-border)] rounded-xl bg-[var(--codevs-dark-secondary)]/30">
      <div className="w-12 h-12 mb-3 rounded-full bg-[var(--codevs-cyan)]/10 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--codevs-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      </div>
      <p className="text-sm font-medium text-[var(--codevs-text-secondary)]">Revenue Chart</p>
      <p className="text-xs text-[var(--codevs-text-muted)] mt-1">Requires @nivo/line</p>
    </div>
  );
}
