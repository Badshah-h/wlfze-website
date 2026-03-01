// Mock data for the WLFZE Analytics Dashboard

export interface KPIData {
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  sparkline: number[];
  icon: string;
}

export interface ShipmentStatus {
  name: string;
  value: number;
  color: string;
}

export interface MonthlyShipment {
  month: string;
  air: number;
  sea: number;
  road: number;
}

export interface LeadConversion {
  month: string;
  submitted: number;
  converted: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  forecast?: boolean;
}

export interface DelayPrediction {
  week: string;
  probability: number;
  threshold: number;
}

export interface AIInsight {
  id: string;
  severity: "info" | "warning" | "critical";
  title: string;
  description: string;
  timestamp: string;
  actionLabel: string;
  actionLink: string;
}

export const kpiData: KPIData[] = [
  {
    label: "Total Shipments",
    value: "12,847",
    delta: 12.5,
    deltaLabel: "vs last month",
    sparkline: [30, 45, 35, 50, 55, 60, 48, 65, 70, 75, 68, 80],
    icon: "package",
  },
  {
    label: "Active Shipments",
    value: "3,429",
    delta: 8.2,
    deltaLabel: "vs last month",
    sparkline: [20, 25, 30, 28, 35, 32, 38, 40, 35, 42, 45, 48],
    icon: "truck",
  },
  {
    label: "Delayed Shipments",
    value: "186",
    delta: -15.3,
    deltaLabel: "vs last month",
    sparkline: [45, 42, 38, 40, 35, 30, 28, 25, 22, 20, 18, 16],
    icon: "alert-triangle",
  },
  {
    label: "Total Leads",
    value: "2,156",
    delta: 23.1,
    deltaLabel: "vs last month",
    sparkline: [15, 20, 18, 25, 28, 30, 35, 32, 40, 42, 45, 50],
    icon: "users",
  },
  {
    label: "Conversion Rate",
    value: "34.8%",
    delta: 5.7,
    deltaLabel: "vs last month",
    sparkline: [22, 24, 26, 25, 28, 30, 29, 32, 33, 34, 33, 35],
    icon: "trending-up",
  },
  {
    label: "Monthly Revenue",
    value: "$2.4M",
    delta: 18.9,
    deltaLabel: "vs last month",
    sparkline: [60, 65, 58, 70, 75, 72, 80, 85, 82, 90, 88, 95],
    icon: "dollar-sign",
  },
];

export const shipmentStatusData: ShipmentStatus[] = [
  { name: "Delivered", value: 6842, color: "#8DC63F" },
  { name: "In Transit", value: 3429, color: "#1F3C88" },
  { name: "Delayed", value: 186, color: "#E84040" },
  { name: "Pending", value: 2390, color: "#F5A623" },
];

export const monthlyShipmentsData: MonthlyShipment[] = [
  { month: "Jan", air: 320, sea: 480, road: 220 },
  { month: "Feb", air: 380, sea: 510, road: 250 },
  { month: "Mar", air: 420, sea: 550, road: 280 },
  { month: "Apr", air: 460, sea: 580, road: 310 },
  { month: "May", air: 500, sea: 620, road: 340 },
  { month: "Jun", air: 540, sea: 660, road: 370 },
  { month: "Jul", air: 580, sea: 700, road: 400 },
  { month: "Aug", air: 520, sea: 680, road: 380 },
  { month: "Sep", air: 560, sea: 720, road: 410 },
  { month: "Oct", air: 600, sea: 750, road: 430 },
  { month: "Nov", air: 640, sea: 790, road: 460 },
  { month: "Dec", air: 680, sea: 830, road: 490 },
];

export const leadConversionData: LeadConversion[] = [
  { month: "Jan", submitted: 120, converted: 38 },
  { month: "Feb", submitted: 145, converted: 45 },
  { month: "Mar", submitted: 160, converted: 52 },
  { month: "Apr", submitted: 175, converted: 58 },
  { month: "May", submitted: 190, converted: 65 },
  { month: "Jun", submitted: 210, converted: 72 },
  { month: "Jul", submitted: 225, converted: 80 },
  { month: "Aug", submitted: 200, converted: 74 },
  { month: "Sep", submitted: 240, converted: 88 },
  { month: "Oct", submitted: 255, converted: 95 },
  { month: "Nov", submitted: 270, converted: 102 },
  { month: "Dec", submitted: 290, converted: 110 },
];

export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 1200000 },
  { month: "Feb", revenue: 1350000 },
  { month: "Mar", revenue: 1480000 },
  { month: "Apr", revenue: 1620000 },
  { month: "May", revenue: 1750000 },
  { month: "Jun", revenue: 1890000 },
  { month: "Jul", revenue: 2050000 },
  { month: "Aug", revenue: 1980000 },
  { month: "Sep", revenue: 2150000 },
  { month: "Oct", revenue: 2280000 },
  { month: "Nov", revenue: 2400000 },
  { month: "Dec", revenue: 2520000 },
  { month: "Jan '25", revenue: 2650000, forecast: true },
  { month: "Feb '25", revenue: 2780000, forecast: true },
  { month: "Mar '25", revenue: 2900000, forecast: true },
];

export const delayPredictionData: DelayPrediction[] = [
  { week: "W1", probability: 12, threshold: 25 },
  { week: "W2", probability: 15, threshold: 25 },
  { week: "W3", probability: 18, threshold: 25 },
  { week: "W4", probability: 22, threshold: 25 },
  { week: "W5", probability: 28, threshold: 25 },
  { week: "W6", probability: 35, threshold: 25 },
  { week: "W7", probability: 32, threshold: 25 },
  { week: "W8", probability: 26, threshold: 25 },
  { week: "W9", probability: 20, threshold: 25 },
  { week: "W10", probability: 16, threshold: 25 },
  { week: "W11", probability: 14, threshold: 25 },
  { week: "W12", probability: 18, threshold: 25 },
];

export const aiInsights: AIInsight[] = [
  {
    id: "1",
    severity: "critical",
    title: "Port Congestion Alert — Jebel Ali",
    description:
      "AI detected 40% increase in vessel queue times at Jebel Ali port. Expected 3-5 day delays on 23 active shipments.",
    timestamp: "2 min ago",
    actionLabel: "View Affected Shipments",
    actionLink: "/admin/shipments?filter=delayed",
  },
  {
    id: "2",
    severity: "warning",
    title: "High-Value Lead Detected",
    description:
      "Lead #L-4892 from Saudi Aramco scored 94/100 by AI. Estimated contract value: $1.2M/year. Auto-response sent.",
    timestamp: "15 min ago",
    actionLabel: "View Lead",
    actionLink: "/admin/leads/L-4892",
  },
  {
    id: "3",
    severity: "info",
    title: "Auto-Responder Activated",
    description:
      "12 inquiries auto-responded in the last hour. 8 qualified leads routed to sales team. Average response time: 45 seconds.",
    timestamp: "32 min ago",
    actionLabel: "View Activity Log",
    actionLink: "/admin/ai-insights/auto-responder",
  },
  {
    id: "4",
    severity: "warning",
    title: "Customs Delay Risk — India Route",
    description:
      "New regulatory inspection requirement detected for Mumbai-Dubai corridor. 15 shipments may be impacted this week.",
    timestamp: "1 hr ago",
    actionLabel: "View Route Details",
    actionLink: "/admin/shipments?route=mumbai-dubai",
  },
  {
    id: "5",
    severity: "critical",
    title: "Revenue Target At Risk",
    description:
      "Current monthly trajectory $2.1M vs $2.5M target. AI recommends accelerating 8 pending quotes valued at $380K total.",
    timestamp: "1.5 hr ago",
    actionLabel: "View Pending Quotes",
    actionLink: "/admin/leads?status=pending-quote",
  },
  {
    id: "6",
    severity: "info",
    title: "Delivery Performance Up",
    description:
      "On-time delivery rate improved to 94.2% this week (+3.1%). Top performing route: Dubai-London (Air).",
    timestamp: "2 hr ago",
    actionLabel: "View Performance",
    actionLink: "/admin/analytics/performance",
  },
  {
    id: "7",
    severity: "warning",
    title: "Capacity Alert — Air Freight",
    description:
      "Available air freight capacity dropping below 15% for next week. Consider booking additional cargo space.",
    timestamp: "3 hr ago",
    actionLabel: "View Capacity",
    actionLink: "/admin/shipments?type=air",
  },
];

export const navItems = [
  { label: "Dashboard", icon: "layout-dashboard", href: "/admin/analytics", active: true },
  { label: "Shipments", icon: "ship", href: "/admin/shipments", active: false },
  { label: "Leads", icon: "users", href: "/admin/leads", active: false },
  { label: "AI Insights", icon: "brain", href: "/admin/ai-insights", active: false },
  { label: "Settings", icon: "settings", href: "/admin/settings", active: false },
];
