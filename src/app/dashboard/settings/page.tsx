"use client";

import { User, Bell, Lock, Globe, CreditCard, ChevronRight } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { icon: User, title: "Profile", desc: "Manage your account details and preferences" },
    { icon: Bell, title: "Notifications", desc: "Control how you receive alerts and updates" },
    { icon: Lock, title: "Security", desc: "Password, 2FA, and session management" },
    { icon: Globe, title: "Language & Region", desc: "Set your preferred language and timezone" },
    { icon: CreditCard, title: "Billing & Plans", desc: "Manage subscriptions and payment methods" },
  ];

  return (
    <>
      <div style={{ marginBottom: 30 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>
          Settings
        </h1>
        <p style={{ color: "#6b7280", fontSize: 13, margin: "6px 0 0" }}>
          Manage your account settings and application preferences.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {sections.map((section, i) => (
          <div
            key={i}
            style={{
              background: "#1a1d2e",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.05)",
              transition: "all 0.2s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ 
                width: 44, 
                height: 44, 
                background: "rgba(99, 102, 241, 0.1)", 
                borderRadius: 12, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                color: "#6366f1"
              }}>
                <section.icon size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{section.title}</h3>
                <p style={{ fontSize: 13, color: "#6b7280", margin: "2px 0 0" }}>{section.desc}</p>
              </div>
            </div>
            <ChevronRight size={18} color="#4b5563" />
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: 40, 
        padding: 24, 
        background: "rgba(239, 68, 68, 0.05)", 
        borderRadius: 16, 
        border: "1px solid rgba(239, 68, 68, 0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: "#f87171", margin: 0 }}>Delete Account</h3>
          <p style={{ fontSize: 13, color: "#991b1b", margin: "2px 0 0" }}>Permanently remove your account and all data.</p>
        </div>
        <button style={{ 
          background: "#ef4444", 
          color: "#fff", 
          border: "none", 
          padding: "10px 20px", 
          borderRadius: 10, 
          fontWeight: 600,
          cursor: "pointer"
        }}>
          Delete
        </button>
      </div>
    </>
  );
}
