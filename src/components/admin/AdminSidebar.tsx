"use client";

import Link from "next/link";
import { FileText, LayoutDashboard, LogOut, MessageSquare, Package, Settings } from "lucide-react";
import portalStyles from "@/app/portal.module.css";

const navItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin?tab=products", icon: Package },
  { name: "Blogs", href: "/admin?tab=blogs", icon: FileText },
  { name: "Queries", href: "/admin?tab=queries", icon: MessageSquare },
  { name: "Settings", href: "/admin?tab=settings", icon: Settings },
];

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  return (
    <>
      <aside className={portalStyles.portalSidebar}>
        <div className={portalStyles.portalSidebarInner}>
          <Link href="/" className={portalStyles.portalBrand}>
            <h2>ROMAN LABS</h2>
            <p>Admin control room</p>
            <span>Manage products, blogs, and contact requests from one front-end dashboard.</span>
          </Link>

          <div className={portalStyles.portalStatus}>
            Session status
            <strong>Local only · demo mode</strong>
          </div>

          <nav className={portalStyles.portalNav} aria-label="Admin navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const tabName = item.name.toLowerCase();
              const isActive = activeTab === tabName || (activeTab === "overview" && tabName === "overview");

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onTabChange(tabName)}
                  aria-current={isActive ? "page" : undefined}
                  className={`${portalStyles.portalNavButton} ${isActive ? portalStyles.portalNavButtonActive : ""}`}
                >
                  <Icon size={18} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div>
            <Link href="/login" className={portalStyles.portalDisconnect}>
              <LogOut size={18} />
              Disconnect
            </Link>
            <p className={portalStyles.portalFootnote}>
              The dashboard is front-end only. Nothing leaves the browser unless the backend is wired later.
            </p>
          </div>
        </div>
      </aside>

      <nav aria-label="Admin navigation" className={`${portalStyles.portalMobileNav} grid-cols-5`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const tabName = item.name.toLowerCase();
          const isActive = activeTab === tabName || (activeTab === "overview" && tabName === "overview");

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onTabChange(tabName)}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              className={`${portalStyles.portalMobileButton} ${isActive ? portalStyles.portalMobileButtonActive : ""}`}
            >
              <Icon size={16} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
