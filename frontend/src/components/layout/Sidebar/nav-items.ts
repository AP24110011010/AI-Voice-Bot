export interface NavItem {
  id: string;
  label: string;
  iconName: string;
  href: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "outline";
}

export const mainNav: NavItem[] = [
  { id: "dashboard", label: "Dashboard", iconName: "LayoutDashboard", href: "/dashboard" },
  { id: "contacts", label: "Contacts", iconName: "Users", href: "/dashboard", badge: "2.4k", badgeVariant: "secondary" },
  { id: "analytics", label: "Analytics", iconName: "BarChart3", href: "/dashboard" },
  { id: "calls", label: "AI Calls", iconName: "PhoneCall", href: "/dashboard", badge: "Live", badgeVariant: "default" },
  { id: "conversations", label: "Conversations", iconName: "MessageSquare", href: "/dashboard" },
  { id: "campaigns", label: "Campaigns", iconName: "Target", href: "/dashboard" },
  { id: "followups", label: "Follow-ups", iconName: "CalendarCheck", href: "/dashboard", badge: "12", badgeVariant: "secondary" },
  { id: "automations", label: "Automations", iconName: "Zap", href: "/dashboard" },
];

export const bottomNav: NavItem[] = [
  { id: "settings", label: "Settings", iconName: "Settings", href: "/dashboard" },
  { id: "help", label: "Help", iconName: "HelpCircle", href: "/dashboard" },
];
