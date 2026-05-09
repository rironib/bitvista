"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChevronDown, Eye } from "lucide-react";
import { salesData, departments } from "@/lib/dashboard-data";
import { StatCard } from "./StatCard";
import { CustomTooltip } from "./CustomTooltip";

import { PageHeader } from "../common/PageHeader";
import { Card } from "../common/Card";

export default function Dashboard() {
  return (
    <>
      <PageHeader 
        title="Business Overview!" 
        description="Here is an overview of your business" 
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <StatCard title="Customers" value="22.343" change="23%" period="4 Days Ago" color="#f59e0b" />
        <StatCard title="Profit" value="32.234" change="40%" period="1 Week" color="#3b82f6" />
        <StatCard title="Expense" value="12.537" change="63%" period="3 Week" color="#8b5cf6" />
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Sales Overview</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "5px 10px", fontSize: 12, cursor: "pointer" }}>
            <div style={{ width: 7, height: 7, borderRadius: 99, background: "#f59e0b" }} />
            ETC
            <ChevronDown size={12} color="#6b7280" />
          </div>
        </div>
        <ResponsiveContainer width="100%" height={185}>
          <BarChart data={salesData} barGap={2} barCategoryGap="32%">
            <XAxis dataKey="month" tick={{ fill: "#4b5563", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#4b5563", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
              {salesData.map((_, i) => (
                <Cell key={i} fill={i === 3 ? "#6366f1" : "rgba(99,102,241,0.3)"} />
              ))}
            </Bar>
            <Bar dataKey="expense" radius={[4, 4, 0, 0]}>
              {salesData.map((_, i) => (
                <Cell key={i} fill={i === 3 ? "#475569" : "rgba(71,85,105,0.4)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Departments Overview</span>
          <span style={{ color: "#6366f1", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            <Eye size={11} /> View All
          </span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Name", "Date", "Time", "Cost", "Admitted"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "5px 0", color: "#4b5563", fontSize: 11, fontWeight: 500, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {departments.map((d, i) => (
              <tr key={i}>
                <td style={{ padding: "11px 0", fontSize: 13, fontWeight: 600 }}>{d.name}</td>
                <td style={{ padding: "11px 0", fontSize: 11, color: "#6b7280" }}>{d.date}</td>
                <td style={{ padding: "11px 0", fontSize: 11, color: "#6b7280" }}>{d.time}</td>
                <td style={{ padding: "11px 0", fontSize: 13 }}>{d.cost}</td>
                <td style={{ padding: "11px 0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
                      <div style={{ width: `${d.progress}%`, height: "100%", background: "linear-gradient(90deg, #6366f1, #818cf8)", borderRadius: 99 }} />
                    </div>
                    <span style={{ fontSize: 10, color: "#6b7280", minWidth: 26 }}>{d.progress}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
