import {
  Home,
  BarChart2,
  Compass,
  Users,
  MessageSquare,
  Briefcase,
} from "lucide-react";

export const salesData = [
  { month: "Jan", profit: 3200, expense: 2100 },
  { month: "Feb", profit: 4800, expense: 3100 },
  { month: "Mar", profit: 5600, expense: 2800 },
  { month: "Apr", profit: 8400, expense: 3400 },
  { month: "May", profit: 4200, expense: 3800 },
  { month: "Jun", profit: 3600, expense: 2900 },
  { month: "Jul", profit: 5200, expense: 3200 },
  { month: "Aug", profit: 4700, expense: 2600 },
  { month: "Sep", profit: 3900, expense: 2200 },
  { month: "Oct", profit: 5100, expense: 3500 },
  { month: "Nov", profit: 4400, expense: 2800 },
  { month: "Dec", profit: 5800, expense: 3100 },
];

export const analyticsChartData = [
  { name: "Mon", users: 4000, revenue: 2400 },
  { name: "Tue", users: 3000, revenue: 1398 },
  { name: "Wed", users: 2000, revenue: 9800 },
  { name: "Thu", users: 2780, revenue: 3908 },
  { name: "Fri", users: 1890, revenue: 4800 },
  { name: "Sat", users: 2390, revenue: 3800 },
  { name: "Sun", users: 3490, revenue: 4300 },
];

export const customers = [
  { name: "Alex Johnson", email: "alex@example.com", status: "Active", spent: "$1,240.50", avatar: "AJ" },
  { name: "Sarah Williams", email: "sarah@example.com", status: "Pending", spent: "$850.00", avatar: "SW" },
  { name: "Michael Chen", email: "mchen@example.com", status: "Active", spent: "$3,420.25", avatar: "MC" },
  { name: "Emma Davis", email: "emma.d@example.com", status: "Inactive", spent: "$120.10", avatar: "ED" },
  { name: "James Wilson", email: "jwilson@example.com", status: "Active", spent: "$2,100.00", avatar: "JW" },
];

export const exploreTrends = [
  { title: "AI Market Growth", growth: "+12.4%", category: "Technology", color: "#6366f1" },
  { title: "Digital Assets", growth: "+8.2%", category: "Finance", color: "#f59e0b" },
  { title: "SaaS Retention", growth: "+15.1%", category: "Business", color: "#10b981" },
  { title: "Remote Work", growth: "-2.3%", category: "Lifestyle", color: "#ef4444" },
];

export const messages = [
  { sender: "Sarah Williams", preview: "The latest report is ready for review.", time: "10 min ago", unread: true, type: "inbox" },
  { sender: "Michael Chen", preview: "Can we schedule a meeting for tomorrow?", time: "2 hours ago", unread: false, type: "inbox" },
  { sender: "Emma Davis", preview: "Thanks for the feedback on the design!", time: "5 hours ago", unread: false, type: "sent" },
  { sender: "James Wilson", preview: "Just sent over the contract updates.", time: "Yesterday", unread: true, type: "archived" },
];

export const activityData = [
  { name: "Online Shop", value: 45, color: "#3b82f6" },
  { name: "Food", value: 43, color: "#f59e0b" },
  { name: "Beauty", value: 32, color: "#8b5cf6" },
  { name: "Investing", value: 22, color: "#06b6d4" },
  { name: "House", value: 12, color: "#10b981" },
];

export const departments = [
  {
    name: "Analytics Press",
    date: "Wed, 2 Jan",
    time: "12:34 AM",
    cost: "$324.30",
    progress: 70,
  },
  {
    name: "Sprint",
    date: "Thu, 4 Sept",
    time: "10:20 PM",
    cost: "$234.30",
    progress: 20,
  },
  {
    name: "Sprint Alpha",
    date: "Thu, 4 Sept",
    time: "09:15 AM",
    cost: "$189.50",
    progress: 55,
  },
];

export const navItems = [
  { icon: Home, label: "Home", href: "/dashboard" },
  { icon: BarChart2, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Compass, label: "Explore", href: "/dashboard/explore" },
  { icon: Users, label: "Customers", href: "/dashboard/customers" },
  { icon: MessageSquare, label: "Message", href: "/dashboard/message" },
  { icon: Briefcase, label: "Business", href: "/dashboard/business" },
];

export const avatarColors = ["#6366f1", "#f59e0b", "#10b981", "#ef4444"];

export interface ChartPayload {
  value: number;
  payload: {
    month: string;
    profit: number;
    expense: number;
  };
}
