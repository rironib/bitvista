"use client";

import { messages } from "@/lib/dashboard-data";
import { Edit, Inbox, Send, Archive } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/common/Card";

export default function MessagePage() {
  const HeaderAction = (
    <button
      style={{
        background: "#6366f1",
        color: "#fff",
        border: "none",
        padding: "10px 18px",
        borderRadius: 10,
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer",
      }}
    >
      <Edit size={16} /> New Message
    </button>
  );

  return (
    <>
      <PageHeader
        title="Messages"
        description="Communication hub for your team and clients"
        action={HeaderAction}
      />

      <div style={{ display: "flex", gap: 24 }}>
        {/* Sidebar Nav */}
        <div
          style={{
            width: 180,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {[
            { icon: Inbox, label: "Inbox", count: 2, active: true },
            { icon: Send, label: "Sent", count: 0, active: false },
            { icon: Archive, label: "Archived", count: 0, active: false },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                borderRadius: 8,
                background: item.active
                  ? "rgba(99,102,241,0.1)"
                  : "transparent",
                color: item.active ? "#818cf8" : "#6b7280",
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <item.icon size={16} /> {item.label}
              </div>
              {item.count > 0 && (
                <span
                  style={{
                    fontSize: 11,
                    background: "#6366f1",
                    color: "#fff",
                    padding: "1px 6px",
                    borderRadius: 10,
                  }}
                >
                  {item.count}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Message List */}
        <Card padding={0} style={{ flex: 1, overflow: "hidden" }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                padding: "20px 24px",
                borderBottom:
                  i === messages.length - 1
                    ? "none"
                    : "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                cursor: "pointer",
                background: msg.unread
                  ? "rgba(255,255,255,0.02)"
                  : "transparent",
              }}
            >
              <div style={{ display: "flex", gap: 16 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: "#818cf820",
                    color: "#818cf8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  {msg.sender.charAt(0)}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: msg.unread ? "#fff" : "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {msg.sender}
                    {msg.unread && (
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#6366f1",
                        }}
                      />
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#6b7280",
                      margin: "4px 0 0",
                      maxWidth: 400,
                    }}
                  >
                    {msg.preview}
                  </p>
                </div>
              </div>
              <span style={{ fontSize: 12, color: "#4b5563" }}>{msg.time}</span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
