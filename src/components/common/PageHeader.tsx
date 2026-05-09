"use client";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "flex-end", 
      marginBottom: 24 
    }}>
      <div>
        <h1 style={{ 
          fontSize: 20, 
          fontWeight: 700, 
          margin: 0, 
          letterSpacing: "-0.4px" 
        }}>
          {title}
        </h1>
        {description && (
          <p style={{ 
            color: "#6b7280", 
            fontSize: 12, 
            margin: "4px 0 0" 
          }}>
            {description}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
