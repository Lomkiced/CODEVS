"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  UserCircle,
  FileText,
  ListTodo,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings,
} from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/clients", label: "Clients", icon: Users },
  { href: "/dashboard/team", label: "Team", icon: UserCircle },
  { href: "/dashboard/invoices", label: "Invoices", icon: FileText },
  { href: "/dashboard/tasks", label: "Tasks", icon: ListTodo },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: MessageSquare },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen z-40 flex flex-col border-r border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-secondary)] transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 h-16 border-b border-[var(--codevs-dark-border)]">
        <img
          src="/logo.png"
          alt="CODEVS"
          className="h-8 w-8 object-contain flex-shrink-0"
        />
        {!collapsed && (
          <span className="text-lg font-bold tracking-wider">
            <span className="gradient-text">CODE</span>VS
          </span>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {SIDEBAR_LINKS.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/dashboard" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-[var(--codevs-cyan)]/10 text-[var(--codevs-cyan)] border border-[var(--codevs-cyan)]/20"
                  : "text-[var(--codevs-text-secondary)] hover:bg-white/5 hover:text-[var(--codevs-text-primary)] border border-transparent"
              )}
              title={collapsed ? link.label : undefined}
            >
              <link.icon size={20} className="flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-[var(--codevs-dark-border)] p-3 space-y-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--codevs-text-muted)] hover:bg-[var(--codevs-red)]/10 hover:text-[var(--codevs-red)] transition-all duration-200"
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut size={20} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full py-2 rounded-xl text-[var(--codevs-text-muted)] hover:bg-white/5 transition-all duration-200"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>
    </aside>
  );
}
