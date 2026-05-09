import { ChartPayload } from "@/lib/dashboard-data";

export const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ChartPayload[];
}) => {
  if (active && payload?.length) {
    return (
      <div
        style={{
          background: "#1e2235",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 10,
          padding: "10px 14px",
          fontSize: 12,
          color: "#e2e8f0",
        }}
      >
        <div style={{ color: "#94a3b8", marginBottom: 4 }}>
          {payload[0]?.payload?.month}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <span style={{ color: "#818cf8" }}>
            Profit <strong>{(payload[0]?.value / 1000).toFixed(1)}k</strong>
          </span>
          <span style={{ color: "#94a3b8" }}>
            Expense <strong>{(payload[1]?.value / 1000).toFixed(1)}k</strong>
          </span>
        </div>
      </div>
    );
  }
  return null;
};
