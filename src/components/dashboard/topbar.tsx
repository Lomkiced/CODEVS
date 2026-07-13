"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/dashboard/projects": "Projects",
  "/dashboard/clients": "Clients",
  "/dashboard/team": "Team Members",
  "/dashboard/invoices": "Invoices",
  "/dashboard/tasks": "Tasks",
  "/dashboard/inquiries": "Inquiries",
};

export function Topbar() {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-6 border-b border-[var(--codevs-dark-border)] bg-[var(--codevs-dark)]/80 backdrop-blur-lg">
      <h1 className="text-lg font-semibold">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-sm">
          <Search size={16} className="text-[var(--codevs-text-muted)]" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] w-48"
          />
        </div>

        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-xl border border-[var(--codevs-dark-border)] flex items-center justify-center text-[var(--codevs-text-muted)] hover:border-[var(--codevs-cyan)]/40 hover:text-[var(--codevs-cyan)] transition-all duration-200">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--codevs-cyan)]/20 to-[var(--codevs-blue)]/20 border border-[var(--codevs-cyan)]/20 flex items-center justify-center text-sm font-bold text-[var(--codevs-cyan)]">
          A
        </div>
      </div>
    </header>
  );
}
