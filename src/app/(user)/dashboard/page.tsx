"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BellRing, CreditCard, Download, LockKeyhole, Mail, Package, Shield, Sparkles, UserRound } from "lucide-react";
import UserSidebar from "@/components/user/UserSidebar";
import LeftThemeCable from "@/components/LeftThemeCable";
import { PRODUCTS_DATA } from "@/data/products";
import portalStyles from "../../portal.module.css";

const RECENT_ORDERS = [
  { id: "ORD-9912", item: "Marvel’s Spider-Man 2", format: "Physical case", date: "2026-06-15", total: "$24.00", status: "Delivered" },
  { id: "ORD-9981", item: "Silent Hill 2", format: "Digital artwork", date: "2026-07-03", total: "$8.00", status: "In transit" },
  { id: "ORD-1004", item: "Elden Ring", format: "Physical case", date: "2026-07-12", total: "$24.00", status: "Preparing" },
];

function UserDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("user@romanlabs.com");
  const [location, setLocation] = useState("Mumbai, India");
  const [bio, setBio] = useState("Collector of strange cover art and physical media.");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  const tabParam = searchParams.get("tab");
  const activeTab = tabParam === "profile" || tabParam === "orders" || tabParam === "settings" ? tabParam : "overview";

  const savedItems = useMemo(() => PRODUCTS_DATA.slice(0, 3), []);

  const handleTabChange = (tab: string) => {
    if (tab === "profile" || tab === "orders" || tab === "settings" || tab === "overview") {
      router.push(`/dashboard${tab === "overview" ? "" : `?tab=${tab}`}`);
    }
  };

  const overview = (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="catalogSurface border p-6">
          <span className="glassBadge">[ USER DASHBOARD ]</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight lg:text-5xl">Welcome back, {name.split(" ")[0]}.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--gray-light)]">
            Track recent orders, edit profile details, and manage your account without leaving the front-end shell.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {[
              { label: "Orders", value: "3" },
              { label: "Downloads", value: "7" },
              { label: "Saved", value: `${savedItems.length}` },
              { label: "Support", value: "2" },
            ].map((item) => (
              <div key={item.label} className={portalStyles.portalInnerCard}>
                <div className="text-xs uppercase tracking-[0.28em] text-[var(--gray)]">{item.label}</div>
                <div className="mt-2 text-3xl font-bold text-[var(--green)]">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="catalogSurface border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Quick actions</h2>
            <Sparkles size={18} className="text-[var(--green)]" />
          </div>

          <div className="mt-5 space-y-3">
            {[
              { icon: Package, title: "Browse catalog", text: "Continue from the public storefront." },
              { icon: Download, title: "Check downloads", text: "Retrieve the latest digital purchases." },
              { icon: Mail, title: "Message support", text: "Follow up on open questions or shipping notes." },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className={`flex items-start gap-4 ${portalStyles.portalInnerCard}`}>
                  <Icon size={18} className="mt-1 text-[var(--green)]" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.22em]">{item.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-[var(--gray-light)]">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`mt-6 text-sm text-[var(--gray-light)] ${portalStyles.portalInnerCard}`}>
            Account status: <span className="text-[var(--green)]">Active</span> · Member since 2026
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="catalogSurface border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent orders</h2>
            <CreditCard size={18} className="text-[var(--green)]" />
          </div>

          <div className="mt-4 space-y-3">
            {RECENT_ORDERS.map((order) => (
              <div key={order.id} className={portalStyles.portalInnerCard}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-[var(--white)]">{order.item}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.24em] text-[var(--gray)]">
                      {order.id} · {order.format}
                    </div>
                  </div>
                  <span className={`glassBadge px-2 py-1 text-[10px] uppercase tracking-[0.22em] ${order.status === "Delivered" ? "text-[var(--green)]" : "text-[var(--gray-light)]"}`}>
                    {order.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-[var(--gray-light)]">
                  <span>{order.date}</span>
                  <span>{order.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="catalogSurface border p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Saved items</h2>
            <BellRing size={18} className="text-[var(--green)]" />
          </div>

          <div className="mt-4 space-y-3">
            {savedItems.map((item) => (
              <div key={item.id} className={`flex items-center justify-between gap-4 ${portalStyles.portalInnerCard}`}>
                <div>
                  <div className="font-bold text-[var(--white)]">{item.gameTitle}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.24em] text-[var(--gray)]">
                    {item.platform} · {item.category}
                  </div>
                </div>
                <div className="text-right text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
                  <div>{item.price}</div>
                  <div className="text-[var(--green)]">Saved</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const profile = (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="catalogSurface border p-6">
        <div className="flex items-center gap-3">
          <UserRound size={18} className="text-[var(--green)]" />
          <h2 className="text-xl font-bold">Profile details</h2>
        </div>

        <div className="mt-4 space-y-3 text-sm text-[var(--gray-light)]">
          <p>Update your contact details and the short profile bio shown in the dashboard.</p>
          <div className={portalStyles.portalInnerCard}>
            <div className="text-xs uppercase tracking-[0.28em] text-[var(--gray)]">Current account</div>
            <div className="mt-2 text-base text-[var(--white)]">{email}</div>
          </div>
        </div>
      </div>

      <form className="catalogSurface border p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Name</label>
            <input value={name} onChange={(event) => setName(event.target.value)} className="w-full px-4 py-3 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Email</label>
            <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full px-4 py-3 text-sm" />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Location</label>
            <input value={location} onChange={(event) => setLocation(event.target.value)} className="w-full px-4 py-3 text-sm" />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Bio</label>
            <textarea value={bio} onChange={(event) => setBio(event.target.value)} className="min-h-28 w-full px-4 py-3 text-sm" />
          </div>
        </div>

        <button type="button" className={`mt-5 ${portalStyles.portalBtnPrimary}`}>
          Save profile
          <Sparkles size={16} />
        </button>
      </form>
    </div>
  );

  const orders = (
    <div className="catalogSurface border p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Order history</h2>
        <Package size={18} className="text-[var(--green)]" />
      </div>

      <div className="mt-4 overflow-x-auto border border-[rgba(247,249,244,0.12)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[rgba(255,255,255,0.03)] text-xs uppercase tracking-[0.28em] text-[var(--gray)]">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Item</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_ORDERS.map((order) => (
              <tr key={order.id} className="border-t border-[rgba(247,249,244,0.08)]">
                <td className="p-4 font-bold text-[var(--white)]">{order.id}</td>
                <td className="p-4 text-[var(--gray-light)]">{order.item}</td>
                <td className="p-4 text-[var(--gray-light)]">{order.date}</td>
                <td className="p-4">
                  <span className={`glassBadge px-2 py-1 text-[10px] uppercase tracking-[0.22em] ${order.status === "Delivered" ? "text-[var(--green)]" : "text-[var(--gray-light)]"}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 text-right font-bold text-[var(--white)]">{order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const settings = (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="catalogSurface border p-6">
        <div className="flex items-center gap-3">
          <Shield size={18} className="text-[var(--green)]" />
          <h2 className="text-xl font-bold">Security</h2>
        </div>

        <div className="mt-4 space-y-4">
          <label className={`flex items-center justify-between gap-4 text-sm text-[var(--gray-light)] ${portalStyles.portalInnerCard}`}>
            Email alerts
            <input type="checkbox" checked={emailAlerts} onChange={(event) => setEmailAlerts(event.target.checked)} className="h-5 w-5 accent-[var(--green)]" />
          </label>
          <label className={`flex items-center justify-between gap-4 text-sm text-[var(--gray-light)] ${portalStyles.portalInnerCard}`}>
            Two-factor auth
            <input type="checkbox" checked={twoFactor} onChange={(event) => setTwoFactor(event.target.checked)} className="h-5 w-5 accent-[var(--green)]" />
          </label>
          <div className={`text-sm text-[var(--gray-light)] ${portalStyles.portalInnerCard}`}>
            Password reset and session revocation can be added here when a real auth backend is connected.
          </div>
        </div>
      </div>

      <form className="catalogSurface border p-6">
        <h2 className="text-xl font-bold">Update password</h2>
        <div className="mt-4 space-y-4">
          <input type="password" placeholder="Current password" className="w-full px-4 py-3 text-sm" />
          <input type="password" placeholder="New password" className="w-full px-4 py-3 text-sm" />
          <input type="password" placeholder="Confirm new password" className="w-full px-4 py-3 text-sm" />
        </div>
        <button type="button" className={`mt-5 ${portalStyles.portalBtnPrimary}`}>
          Save security changes
          <LockKeyhole size={16} />
        </button>
      </form>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return profile;
      case "orders":
        return orders;
      case "settings":
        return settings;
      case "overview":
      default:
        return overview;
    }
  };

  return (
    <div className="flex min-h-screen text-[var(--white)]">
      <LeftThemeCable />
      <UserSidebar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className={`flex-1 overflow-y-auto ${portalStyles.dashboardMain}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto max-w-6xl"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function UserDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--black)]" aria-busy="true" />}>
      <UserDashboardContent />
    </Suspense>
  );
}
