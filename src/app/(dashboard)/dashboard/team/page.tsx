import { UserCircle, Plus } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Team Members</h2>
          <p className="text-sm text-[var(--codevs-text-muted)] mt-1">Manage your development team roster and availability</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--codevs-cyan)] text-[var(--codevs-dark)] glow-button hover:bg-[var(--codevs-cyan)]/90 transition-all duration-300">
          <Plus size={16} /> Add Member
        </button>
      </div>
      <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-16 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[var(--codevs-green)]/10 border border-[var(--codevs-green)]/20 flex items-center justify-center text-[var(--codevs-green)]"><UserCircle size={28} /></div>
        <h3 className="text-lg font-semibold mb-2">No team members yet</h3>
        <p className="text-sm text-[var(--codevs-text-muted)] max-w-sm mx-auto">Connect Supabase to manage your team.</p>
      </div>
    </div>
  );
}
