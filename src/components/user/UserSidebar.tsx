"use client";

import Link from "next/link";
import { LayoutDashboard, LogOut, Settings, ShoppingBag, User } from "lucide-react";
import portalStyles from "@/app/portal.module.css";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/dashboard?tab=profile", icon: User },
  { name: "Orders", href: "/dashboard?tab=orders", icon: ShoppingBag },
  { name: "Settings", href: "/dashboard?tab=settings", icon: Settings },
];

interface UserSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function UserSidebar({ activeTab, onTabChange }: UserSidebarProps) {
  return (
    <>
      <aside className={portalStyles.portalSidebar}>
        <div className={portalStyles.portalSidebarInner}>
          <Link href="/" className={portalStyles.portalBrand}>
            <h2>ROMAN LABS</h2>
            <p>User profile</p>
            <span>Track orders, edit your profile, and tune account preferences from one place.</span>
          </Link>

          <div className={portalStyles.portalStatus}>
            Status
            <strong>Signed in · demo profile</strong>
          </div>

          <nav className={portalStyles.portalNav} aria-label="Dashboard navigation">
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
              This dashboard is local-only until the backend is connected.
            </p>
          </div>
        </div>
      </aside>

      <nav aria-label="Dashboard navigation" className={`${portalStyles.portalMobileNav} grid-cols-4`}>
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
              <Icon size={17} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
