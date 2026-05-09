"use client";

import { 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { analyticsChartData } from "@/lib/dashboard-data";
import { StatCard } from "@/components/dashboard/StatCard";

import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/common/Card";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader 
        title="Analytics Overview" 
        description="Tracking user engagement and revenue streams" 
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <StatCard title="Active Users" value="12,843" change="+12%" period="vs last week" color="#6366f1" />
        <StatCard title="Conversion" value="3.42%" change="+0.8%" period="vs last week" color="#10b981" />
        <StatCard title="Avg. Session" value="4m 32s" change="-5%" period="vs last week" color="#f59e0b" />
      </div>

      <Card>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>User Growth & Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={analyticsChartData}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <Tooltip 
              contentStyle={{ background: '#13172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="users" stroke="#6366f1" fillOpacity={1} fill="url(#colorUsers)" />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={0} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </>
  );
}
