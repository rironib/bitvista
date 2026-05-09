"use client";

import { customers } from "@/lib/dashboard-data";
import { Search, Filter, MoreHorizontal } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/common/Card";

export default function CustomersPage() {
  const HeaderAction = (
    <div style={{ display: "flex", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#1a1d2e", padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
        <Search size={14} color="#6b7280" />
        <input type="text" placeholder="Search customers..." style={{ background: "none", border: "none", color: "#fff", fontSize: 13, outline: "none" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#1a1d2e", padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)", cursor: "pointer", fontSize: 13 }}>
        <Filter size={14} /> Filter
      </div>
    </div>
  );

  return (
    <>
      <PageHeader 
        title="Customer Management" 
        description="View and manage your customer database" 
        action={HeaderAction}
      />
      
      <Card padding={0} style={{ overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              {["Customer", "Status", "Total Spent", "Action"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "16px 20px", fontSize: 12, color: "#6b7280", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i} style={{ borderBottom: i === customers.length - 1 ? "none" : "1px solid rgba(255,255,255,0.05)" }}>
                <td style={{ padding: "16px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: "#3b82f620", color: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>
                      {c.avatar}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: "#6b7280" }}>{c.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "16px 20px" }}>
                  <span style={{ 
                    padding: "4px 8px", 
                    borderRadius: 6, 
                    fontSize: 11, 
                    fontWeight: 600,
                    background: c.status === 'Active' ? '#10b98120' : c.status === 'Pending' ? '#f59e0b20' : '#ef444420',
                    color: c.status === 'Active' ? '#10b981' : c.status === 'Pending' ? '#f59e0b' : '#ef4444'
                  }}>
                    {c.status}
                  </span>
                </td>
                <td style={{ padding: "16px 20px", fontSize: 14, fontWeight: 500 }}>{c.spent}</td>
                <td style={{ padding: "16px 20px" }}>
                  <MoreHorizontal size={18} color="#6b7280" style={{ cursor: "pointer" }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
