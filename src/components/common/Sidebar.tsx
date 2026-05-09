import { Search, HelpCircle, Settings, LogOut, Home } from "lucide-react";
import { navItems } from "@/lib/dashboard-data";
import { siteConfig } from "@/config/site";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 215,
        borderRight: "1.5px solid var(--border)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "20px 0",
        background: "var(--background)",
      }}
    >
      <div>
        <div
          style={{
            padding: "0 22px",
            marginBottom: 35,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              background: "var(--primary)",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            {siteConfig.company.logo}
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, color: "var(--foreground)" }}>
            {siteConfig.name}
          </span>
        </div>

        <div style={{ padding: "0 18px", marginBottom: 25 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.05)",
              borderRadius: 10,
              padding: "8px 10px",
            }}
          >
            <Search size={13} color="#6b7280" />
            <span style={{ color: "#4b5563", fontSize: 12 }}>Search</span>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1 }}>
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "10px 18px",
                cursor: "pointer",
                position: "relative",
                background: isActive ? "rgba(99,102,241,0.12)" : "transparent",
                color: isActive ? "#818cf8" : "#6b7280",
                fontWeight: isActive ? 600 : 400,
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "20%",
                    bottom: "20%",
                    width: 3,
                    background: "#6366f1",
                    borderRadius: "0 3px 3px 0",
                  }}
                />
              )}
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div>
        {[
          { icon: Home, label: "Home", href: "/" },
          {
            icon: HelpCircle,
            label: "Help Center",
            href: "/dashboard/settings/support",
          },
          { icon: Settings, label: "Settings", href: "/dashboard/settings" },
          { icon: LogOut, label: "Logout", href: "/" },
        ].map(({ icon: Icon, label, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "10px 18px",
                cursor: "pointer",
                color: isActive ? "#818cf8" : "#6b7280",
                fontSize: 13,
                textDecoration: "none",
                background: isActive ? "rgba(99,102,241,0.12)" : "transparent",
              }}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
