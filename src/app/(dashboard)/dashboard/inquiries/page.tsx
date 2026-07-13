import { MessageSquare, Search, Filter } from "lucide-react";

export default function InquiriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Inquiries</h2>
          <p className="text-sm text-[var(--codevs-text-muted)] mt-1">Manage contact form submissions</p>
        </div>
      </div>
      
      {/* Search and Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-sm flex-1 max-w-sm">
          <Search size={16} className="text-[var(--codevs-text-muted)]" />
          <input type="text" placeholder="Search inquiries..." className="bg-transparent outline-none text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] w-full" />
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border border-[var(--codevs-dark-border)] text-[var(--codevs-text-secondary)] hover:border-[var(--codevs-cyan)]/40 transition-all">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-16 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[var(--codevs-cyan)]/10 border border-[var(--codevs-cyan)]/20 flex items-center justify-center text-[var(--codevs-cyan)]">
          <MessageSquare size={28} />
        </div>
        <h3 className="text-lg font-semibold mb-2">No inquiries yet</h3>
        <p className="text-sm text-[var(--codevs-text-muted)] max-w-sm mx-auto">
          Contact form submissions will appear here once connected to Supabase.
        </p>
      </div>
    </div>
  );
}
