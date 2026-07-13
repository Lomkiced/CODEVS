"use client";

// Placeholder for NIVO Pie chart
export function ProjectStatusChart() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-[var(--codevs-dark-border)] rounded-xl bg-[var(--codevs-dark-secondary)]/30">
      <div className="w-12 h-12 mb-3 rounded-full bg-[var(--codevs-purple)]/10 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--codevs-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
      </div>
      <p className="text-sm font-medium text-[var(--codevs-text-secondary)]">Project Status Chart</p>
      <p className="text-xs text-[var(--codevs-text-muted)] mt-1">Requires @nivo/pie</p>
    </div>
  );
}
