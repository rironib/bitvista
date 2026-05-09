"use client";

import { exploreTrends } from "@/lib/dashboard-data";
import { TrendingUp, Sparkles } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/common/Card";

export default function ExplorePage() {
  return (
    <>
      <PageHeader 
        title="Explore Insights" 
        description="Discover trending topics and market opportunities" 
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 30 }}>
        {exploreTrends.map((trend, i) => (
          <Card key={i} padding={24} style={{ position: "relative", overflow: "hidden" }}>
            <div style={{ 
              position: "absolute", 
              top: -20, 
              right: -20, 
              width: 100, 
              height: 100, 
              background: trend.color, 
              opacity: 0.05, 
              borderRadius: "50%" 
            }} />
            <div style={{ color: trend.color, fontSize: 12, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <TrendingUp size={14} /> {trend.category}
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{trend.title}</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: trend.growth.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 600, fontSize: 14 }}>{trend.growth}</span>
              <span style={{ color: "#6b7280", fontSize: 12 }}>growth this month</span>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)", padding: 32, borderRadius: 24, border: "1px solid rgba(99, 102, 241, 0.1)", textAlign: "center" }}>
        <Sparkles size={32} color="#6366f1" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>AI-Powered Recommendations</h2>
        <p style={{ color: "#94a3b8", fontSize: 14, maxWidth: 500, margin: "0 auto 24px", lineHeight: 1.6 }}>
          Our intelligence engine has identified 12 new potential market segments based on your current business performance.
        </p>
        <button style={{ background: "#6366f1", color: "#fff", border: "none", padding: "12px 24px", borderRadius: 10, fontWeight: 600, cursor: "pointer" }}>
          Generate Report
        </button>
      </div>
    </>
  );
}
