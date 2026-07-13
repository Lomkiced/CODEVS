import {
  TrendingUp,
  FolderKanban,
  Users,
  DollarSign,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

// Placeholder data — will be replaced with Supabase RPC calls
const MOCK_KPIS = {
  total_revenue: 850000,
  monthly_revenue: 125000,
  active_projects: 4,
  total_clients: 5,
  new_clients_this_month: 1,
  avg_completion_days: 45,
  outstanding_invoices: 175000,
  overdue_invoices: 25000,
  total_inquiries: 28,
  converted_inquiries: 8,
  inquiry_conversion_rate: 28.6,
  team_utilization_avg: 78.5,
};

const KPI_CARDS = [
  {
    label: "Total Revenue",
    value: `₱${(MOCK_KPIS.total_revenue / 1000).toFixed(0)}K`,
    change: "+12.5%",
    positive: true,
    icon: DollarSign,
    color: "var(--codevs-cyan)",
  },
  {
    label: "Active Projects",
    value: MOCK_KPIS.active_projects.toString(),
    change: "+2 this month",
    positive: true,
    icon: FolderKanban,
    color: "var(--codevs-blue)",
  },
  {
    label: "Total Clients",
    value: MOCK_KPIS.total_clients.toString(),
    change: `+${MOCK_KPIS.new_clients_this_month} new`,
    positive: true,
    icon: Users,
    color: "var(--codevs-purple)",
  },
  {
    label: "Team Utilization",
    value: `${MOCK_KPIS.team_utilization_avg}%`,
    change: "Healthy",
    positive: true,
    icon: BarChart3,
    color: "var(--codevs-green)",
  },
  {
    label: "Avg. Completion",
    value: `${MOCK_KPIS.avg_completion_days}d`,
    change: "-5 days",
    positive: true,
    icon: Clock,
    color: "#06b6d4",
  },
  {
    label: "Outstanding",
    value: `₱${(MOCK_KPIS.outstanding_invoices / 1000).toFixed(0)}K`,
    change: `₱${(MOCK_KPIS.overdue_invoices / 1000).toFixed(0)}K overdue`,
    positive: false,
    icon: AlertTriangle,
    color: "var(--codevs-amber)",
  },
  {
    label: "Conversion Rate",
    value: `${MOCK_KPIS.inquiry_conversion_rate}%`,
    change: `${MOCK_KPIS.converted_inquiries}/${MOCK_KPIS.total_inquiries}`,
    positive: true,
    icon: TrendingUp,
    color: "#8b5cf6",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi) => (
          <div
            key={kpi.label}
            className="relative overflow-hidden rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-5 transition-all duration-300 hover:border-opacity-60 group"
          >
            {/* Background glow */}
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"
              style={{ backgroundColor: kpi.color }}
            />

            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: `color-mix(in srgb, ${kpi.color} 15%, transparent)`,
                  color: kpi.color,
                }}
              >
                <kpi.icon size={20} />
              </div>
              <ArrowUpRight
                size={16}
                className="text-[var(--codevs-text-muted)] group-hover:text-[var(--codevs-cyan)] transition-colors"
              />
            </div>

            <p className="text-sm text-[var(--codevs-text-muted)] mb-1">
              {kpi.label}
            </p>
            <p className="text-2xl font-bold mb-1">{kpi.value}</p>
            <p
              className={`text-xs font-medium ${
                kpi.positive
                  ? "text-[var(--codevs-green)]"
                  : "text-[var(--codevs-amber)]"
              }`}
            >
              {kpi.change}
            </p>
          </div>
        ))}
      </div>

      {/* Charts placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-6">
          <h3 className="text-sm font-semibold mb-4 text-[var(--codevs-text-secondary)]">
            Revenue Trend
          </h3>
          <div className="h-64 flex items-center justify-center text-[var(--codevs-text-muted)] text-sm">
            <p>NIVO Line Chart — Connect Supabase to activate</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-6">
          <h3 className="text-sm font-semibold mb-4 text-[var(--codevs-text-secondary)]">
            Project Status Breakdown
          </h3>
          <div className="h-64 flex items-center justify-center text-[var(--codevs-text-muted)] text-sm">
            <p>NIVO Pie Chart — Connect Supabase to activate</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--codevs-dark-border)] bg-[var(--codevs-dark-card)] p-6">
        <h3 className="text-sm font-semibold mb-4 text-[var(--codevs-text-secondary)]">
          Team Utilization
        </h3>
        <div className="h-64 flex items-center justify-center text-[var(--codevs-text-muted)] text-sm">
          <p>NIVO Bar Chart — Connect Supabase to activate</p>
        </div>
      </div>
    </div>
  );
}
