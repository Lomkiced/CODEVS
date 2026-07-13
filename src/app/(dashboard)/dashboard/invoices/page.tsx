import { FileText, Plus, Search, Filter } from "lucide-react";

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Invoices</h2>
          <p className="text-sm text-[var(--codevs-text-muted)] mt-1">Track billing and payment status</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:bg-[var(--codevs-cyan)]/90 transition-all duration-300">
          <Plus size={16} /> New Invoice
        </button>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--codevs-dark-secondary)] border border-[var(--codevs-dark-border)] text-sm flex-1 max-w-sm">
          <Search size={16} className="text-[var(--codevs-text-muted)]" />
          <input type="text" placeholder="Search invoices..." className="bg-transparent outline-none text-[var(--codevs-text-primary)] placeholder:text-[var(--codevs-text-muted)] w-full" />
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border border-[var(--codevs-dark-border)] text-[var(--codevs-text-secondary)] hover:border-[var(--codevs-cyan)]/40 transition-all">
          <Filter size={16} /> Filter
        </button>
      </div>
      <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-16 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[var(--codevs-amber)]/10 border border-[var(--codevs-amber)]/20 flex items-center justify-center text-[var(--codevs-amber)]"><FileText size={28} /></div>
        <h3 className="text-lg font-semibold mb-2">No invoices yet</h3>
        <p className="text-sm text-[var(--codevs-text-muted)] max-w-sm mx-auto">Connect Supabase to start tracking invoices and payments.</p>
      </div>
    </div>
  );
}
