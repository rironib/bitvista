"use client";

import Sidebar from "@/components/common/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: "var(--background)",
        color: "var(--foreground)",
        overflow: "hidden",
      }}
    >
      <Sidebar />
      <main style={{ flex: 1, overflowY: "auto", padding: "24px 24px" }}>
        {children}
      </main>
    </div>
  );
}
