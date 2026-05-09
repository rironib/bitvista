"use client";

import { Search, BookOpen, MessageCircle, FileText, ExternalLink, Mail } from "lucide-react";

export default function HelpCenterPage() {
  const categories = [
    { icon: BookOpen, title: "Getting Started", count: 12 },
    { icon: FileText, title: "Documentation", count: 24 },
    { icon: MessageCircle, title: "Community Forum", count: 8 },
  ];

  const faqs = [
    "How do I reset my password?",
    "Can I upgrade my plan anytime?",
    "How to export my data?",
    "Where can I find my API key?",
  ];

  return (
    <>
      <div style={{ textAlign: "center", padding: "40px 0 60px" }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px" }}>
          How can we help you today?
        </h1>
        <div style={{ 
          maxWidth: 600, 
          margin: "0 auto", 
          position: "relative",
          display: "flex",
          alignItems: "center"
        }}>
          <Search size={20} color="#6b7280" style={{ position: "absolute", left: 16 }} />
          <input 
            type="text" 
            placeholder="Search for articles, guides, or questions..." 
            style={{ 
              width: "100%", 
              padding: "16px 16px 16px 48px", 
              background: "#1a1d2e", 
              border: "1px solid rgba(255,255,255,0.1)", 
              borderRadius: 14, 
              color: "#fff",
              fontSize: 15,
              outline: "none",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20, marginBottom: 40 }}>
        {categories.map((cat, i) => (
          <div key={i} style={{ 
            background: "#1a1d2e", 
            padding: 24, 
            borderRadius: 20, 
            border: "1px solid rgba(255,255,255,0.05)",
            cursor: "pointer",
            transition: "transform 0.2s ease"
          }}>
            <div style={{ 
              width: 48, 
              height: 48, 
              background: "rgba(99, 102, 241, 0.1)", 
              borderRadius: 14, 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              color: "#6366f1",
              marginBottom: 16
            }}>
              <cat.icon size={24} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 4px" }}>{cat.title}</h3>
            <p style={{ fontSize: 13, color: "#6b7280", margin: 0 }}>{cat.count} articles</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        <div style={{ background: "#1a1d2e", padding: 24, borderRadius: 20, border: "1px solid rgba(255,255,255,0.05)" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Frequently Asked Questions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ 
                padding: "12px 0", 
                borderBottom: "1px solid rgba(255,255,255,0.03)", 
                display: "flex", 
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                color: "#94a3b8",
                fontSize: 14
              }}>
                {faq}
                <ExternalLink size={14} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ 
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)", 
          padding: 30, 
          borderRadius: 20, 
          border: "1px solid rgba(99, 102, 241, 0.2)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center"
        }}>
          <Mail size={40} color="#6366f1" style={{ marginBottom: 20 }} />
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Still need help?</h3>
          <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
            Our support team is available 24/7 to help you with any technical or account issues.
          </p>
          <button style={{ 
            background: "#6366f1", 
            color: "#fff", 
            border: "none", 
            padding: "14px 28px", 
            borderRadius: 12, 
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 10px 20px rgba(99, 102, 241, 0.2)"
          }}>
            Contact Support
          </button>
        </div>
      </div>
    </>
  );
}
