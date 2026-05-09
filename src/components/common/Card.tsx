"use client";

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  padding?: string | number;
}

export function Card({ children, style, padding = "18px 20px" }: CardProps) {
  return (
    <div
      style={{
        background: "var(--card)",
        borderRadius: 16,
        padding: padding,
        border: "1px solid var(--border)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
