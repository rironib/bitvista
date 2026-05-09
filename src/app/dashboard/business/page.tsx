"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { Target, PieChart as PieChartIcon } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/common/Card";

export default function BusinessPage() {
  return (
    <>
      <PageHeader 
        title="Business Performance" 
        description="Strategic overview and revenue targets" 
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <StatCard title="Annual Revenue" value="$2.4M" change="+18%" period="vs target" color="#6366f1" />
        <StatCard title="EBITDA" value="32.5%" change="+2.4%" period="vs target" color="#10b981" />
        <StatCard title="Burn Rate" value="$120k" change="-8%" period="vs target" color="#ef4444" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <Card padding={24}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <Target size={18} color="#6366f1" /> Strategic Goals
          </h3>
          {[
            { goal: "Market Expansion", progress: 65, status: "On Track" },
            { goal: "Customer Retention", progress: 82, status: "Exceeding" },
            { goal: "Product Innovation", progress: 40, status: "Delayed" },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}>
                <span style={{ fontWeight: 600 }}>{item.goal}</span>
                <span style={{ color: "#6b7280" }}>{item.status}</span>
              </div>
              <div style={{ width: "100%", height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 10, overflow: "hidden" }}>
                <div style={{ width: `${item.progress}%`, height: "100%", background: "#6366f1", borderRadius: 10 }} />
              </div>
            </div>
          ))}
        </Card>

        <Card padding={24} style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
           <PieChartIcon size={48} color="#6366f1" style={{ opacity: 0.2, marginBottom: 16 }} />
           <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>Revenue by Segment</h3>
           <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.6 }}>
             SaaS subscriptions currently account for 74% of total revenue, with consulting services making up the remaining 26%.
           </p>
           <div style={{ display: "flex", gap: 20, marginTop: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#94a3b8" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#6366f1" }} /> SaaS
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#94a3b8" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} /> Services
              </div>
           </div>
        </Card>
      </div>
    </>
  );
}
