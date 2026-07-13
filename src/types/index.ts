// ===== Database Types =====
export type ProjectStatus =
  | "planning"
  | "in_progress"
  | "review"
  | "completed"
  | "on_hold"
  | "cancelled";

export type TaskStatus =
  | "backlog"
  | "todo"
  | "in_progress"
  | "review"
  | "done";

export type InvoiceStatus =
  | "draft"
  | "sent"
  | "paid"
  | "overdue"
  | "cancelled";

export type InquiryStatus =
  | "new"
  | "read"
  | "responded"
  | "converted"
  | "archived";

export type ClientStatus = "active" | "inactive" | "prospect";

export type TeamRole =
  | "developer"
  | "designer"
  | "pm"
  | "devops"
  | "qa";

export type Availability = "available" | "busy" | "on_leave";

export type Priority = "low" | "medium" | "high" | "critical";

// ===== Dashboard KPI Types =====
export interface DashboardSummary {
  total_revenue: number;
  monthly_revenue: number;
  active_projects: number;
  total_clients: number;
  new_clients_this_month: number;
  avg_completion_days: number;
  outstanding_invoices: number;
  overdue_invoices: number;
  total_inquiries: number;
  converted_inquiries: number;
  inquiry_conversion_rate: number;
  team_utilization_avg: number;
}

export interface RevenueDataPoint {
  period: string;
  total_revenue: number;
  invoices_paid: number;
}

export interface ProjectStatusBreakdown {
  status: ProjectStatus;
  count: number;
  total_budget: number;
}

export interface TeamUtilization {
  member_id: string;
  name: string;
  role: string;
  available_hours: number;
  logged_hours: number;
  utilization_pct: number;
}

// ===== Component Props =====
export interface SectionProps {
  className?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  client: string;
  tags: readonly string[];
  color: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: readonly string[];
  highlighted: boolean;
  cta: string;
}

// ===== Form Types =====
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
}
