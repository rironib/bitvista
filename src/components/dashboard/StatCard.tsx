import { MoreHorizontal } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  period: string;
  color: string;
}

export function StatCard({
  title,
  value,
  change,
  period,
  color,
}: StatCardProps) {
  const pct = parseInt(change);
  return (
    <div
      style={{
        background: "#1a1d2e",
        borderRadius: 16,
        padding: "20px 22px",
        flex: 1,
        minWidth: 0,
        border: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span style={{ color: "#9ca3af", fontSize: 13, fontWeight: 500 }}>
          {title}
        </span>
        <MoreHorizontal size={16} color="#6b7280" />
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: "#f1f5f9",
          marginBottom: 14,
          letterSpacing: "-0.5px",
        }}
      >
        {value}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color, minWidth: 34 }}>
          {change}
        </span>
        <div
          style={{
            flex: 1,
            height: 5,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 99,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${color}88, ${color})`,
              borderRadius: 99,
            }}
          />
        </div>
        <span style={{ fontSize: 11, color: "#6b7280", whiteSpace: "nowrap" }}>
          {period}
        </span>
      </div>
    </div>
  );
}
