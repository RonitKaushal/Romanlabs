"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import AdminSidebar from "@/components/admin/AdminSidebar";
import LeftThemeCable from "@/components/LeftThemeCable";
import BlogsManager from "@/components/admin/BlogsManager";
import ProductsManager from "@/components/admin/ProductsManager";
import QueriesManager from "@/components/admin/QueriesManager";
import {
  ADMIN_STORAGE_KEY,
  defaultAdminState,
  hydrateAdminState,
  type AdminDashboardState,
  type AdminSiteSettings,
  type AdminTab,
  type BlogDraft,
  type ProductDraft,
} from "@/components/admin/dashboard-data";
import styles from "../../portal.module.css";

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab");
  const activeTab: AdminTab = tabParam === "products" || tabParam === "blogs" || tabParam === "queries" || tabParam === "settings" ? tabParam : "overview";
  const [dashboardState, setDashboardState] = useState<AdminDashboardState>(() => {
    if (typeof window === "undefined") {
      return defaultAdminState;
    }

    try {
      const stored = window.localStorage.getItem(ADMIN_STORAGE_KEY);
      return stored ? hydrateAdminState(JSON.parse(stored) as Partial<AdminDashboardState>) : defaultAdminState;
    } catch {
      return defaultAdminState;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(dashboardState));
  }, [dashboardState]);

  const handleTabChange = (tab: string) => {
    if (tab === "products" || tab === "blogs" || tab === "queries" || tab === "settings" || tab === "overview") {
      router.push(`/admin${tab === "overview" ? "" : `?tab=${tab}`}`);
    }
  };

  const createId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  const handleCreateProduct = (product: ProductDraft) => {
    setDashboardState((current) => ({
      ...current,
      products: [{ ...product, id: createId("PRD") }, ...current.products],
    }));
  };

  const handleUpdateProduct = (id: string, product: ProductDraft) => {
    setDashboardState((current) => ({
      ...current,
      products: current.products.map((entry) => (entry.id === id ? { ...product, id } : entry)),
    }));
  };

  const handleDeleteProduct = (id: string) => {
    setDashboardState((current) => ({
      ...current,
      products: current.products.filter((entry) => entry.id !== id),
    }));
  };

  const handleCreateBlog = (blog: BlogDraft) => {
    setDashboardState((current) => ({
      ...current,
      blogs: [{ ...blog, id: createId("BLG") }, ...current.blogs],
    }));
  };

  const handleUpdateBlog = (id: string, blog: BlogDraft) => {
    setDashboardState((current) => ({
      ...current,
      blogs: current.blogs.map((entry) => (entry.id === id ? { ...blog, id } : entry)),
    }));
  };

  const handleDeleteBlog = (id: string) => {
    setDashboardState((current) => ({
      ...current,
      blogs: current.blogs.filter((entry) => entry.id !== id),
    }));
  };

  const handleMarkRead = (id: string) => {
    setDashboardState((current) => ({
      ...current,
      queries: current.queries.map((query) => (query.id === id ? { ...query, status: "Read" } : query)),
    }));
  };

  const handleArchiveQuery = (id: string) => {
    setDashboardState((current) => ({
      ...current,
      queries: current.queries.map((query) => (query.id === id ? { ...query, status: "Archived" } : query)),
    }));
  };

  const handleDeleteQuery = (id: string) => {
    setDashboardState((current) => ({
      ...current,
      queries: current.queries.filter((query) => query.id !== id),
    }));
  };

  const updateSiteSettings = (patch: Partial<AdminSiteSettings>) => {
    setDashboardState((current) => ({
      ...current,
      site: {
        ...current.site,
        ...patch,
      },
    }));
  };

  const overviewMetrics = useMemo(
    () => ({
      products: dashboardState.products.length,
      blogs: dashboardState.blogs.length,
      queries: dashboardState.queries.length,
      unreadQueries: dashboardState.queries.filter((query) => query.status === "Unread").length,
    }),
    [dashboardState],
  );

  const renderContent = () => {
    switch (activeTab) {
      case "products":
        return (
          <ProductsManager
            products={dashboardState.products}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        );
      case "blogs":
        return (
          <BlogsManager
            blogs={dashboardState.blogs}
            onCreateBlog={handleCreateBlog}
            onUpdateBlog={handleUpdateBlog}
            onDeleteBlog={handleDeleteBlog}
          />
        );
      case "queries":
        return (
          <QueriesManager
            queries={dashboardState.queries}
            onMarkRead={handleMarkRead}
            onArchive={handleArchiveQuery}
            onDelete={handleDeleteQuery}
          />
        );
      case "settings":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="glassBadge inline-flex px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Store settings</span>
              <h1 className="text-3xl font-bold tracking-tight">Site controls</h1>
              <p className="text-sm text-[var(--gray)]">Adjust banner copy, support routing, and dispatch status from the dashboard.</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Homepage banner</label>
                    <input value={dashboardState.site.banner} onChange={(event) => updateSiteSettings({ banner: event.target.value })} className="w-full px-4 py-3 text-sm" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Support email</label>
                    <input type="email" value={dashboardState.site.supportEmail} onChange={(event) => updateSiteSettings({ supportEmail: event.target.value })} className="w-full px-4 py-3 text-sm" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Dispatch window</label>
                    <input value={dashboardState.site.dispatchWindow} onChange={(event) => updateSiteSettings({ dispatchWindow: event.target.value })} className="w-full px-4 py-3 text-sm" />
                  </div>

                  <label className="inline-flex items-center gap-3 text-sm text-[var(--gray-light)]">
                    <input
                      type="checkbox"
                      checked={dashboardState.site.storeStatus === "Open"}
                      onChange={(event) => updateSiteSettings({ storeStatus: event.target.checked ? "Open" : "Paused" })}
                      className="h-5 w-5 accent-[var(--green)]"
                    />
                    Store open to the public
                  </label>
                </div>
              </div>

              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <h2 className="text-xl font-bold">Live preview</h2>
                <div className="mt-4 space-y-4 text-sm text-[var(--gray-light)]">
                  <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4">
                    <div className="text-xs uppercase tracking-[0.28em] text-[var(--gray)]">Banner copy</div>
                    <div className="mt-2 text-base text-[var(--white)]">{dashboardState.site.banner}</div>
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4">
                    <div className="text-xs uppercase tracking-[0.28em] text-[var(--gray)]">Support routing</div>
                    <div className="mt-2 text-base text-[var(--white)]">{dashboardState.site.supportEmail}</div>
                  </div>

                  <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4">
                    <div className="text-xs uppercase tracking-[0.28em] text-[var(--gray)]">Store status</div>
                    <div className={`mt-2 text-base font-bold ${dashboardState.site.storeStatus === "Open" ? "text-[var(--green)]" : "text-[var(--yellow)]"}`}>{dashboardState.site.storeStatus}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "overview":
      default:
        return (
          <div className="space-y-8">
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <span className="glassBadge inline-flex px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Command center</span>
                <h1 className="mt-4 text-4xl font-bold tracking-tight">System overview</h1>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--gray)]">The dashboard is front-end only, but it behaves like a real control room: products, blogs, queries, and store settings all update live in the browser.</p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">
                  <span className="glassBadge px-3 py-2 text-[var(--green)]">Saved locally</span>
                  <span className="glassBadge px-3 py-2">No backend connected</span>
                  <span className="glassBadge px-3 py-2">Editorial catalog</span>
                </div>
              </div>

              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Admin status</div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4">
                    <div className="text-xs uppercase tracking-[0.24em] text-[var(--gray)]">Store</div>
                    <div className="mt-2 text-2xl font-bold text-[var(--white)]">{dashboardState.site.storeStatus}</div>
                  </div>
                  <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4">
                    <div className="text-xs uppercase tracking-[0.24em] text-[var(--gray)]">Unread</div>
                    <div className="mt-2 text-2xl font-bold text-[var(--red)]">{overviewMetrics.unreadQueries}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[var(--gray-light)]">Use the sidebar to switch between inventory, blogs, and contact queue views. Changes are persisted in localStorage for this browser session.</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="text-xs uppercase tracking-[0.32em] text-[var(--gray-light)]">Products</div>
                <div className="mt-3 text-4xl font-bold text-[var(--green)]">{overviewMetrics.products}</div>
              </div>
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="text-xs uppercase tracking-[0.32em] text-[var(--gray-light)]">Blogs</div>
                <div className="mt-3 text-4xl font-bold text-[var(--green)]">{overviewMetrics.blogs}</div>
              </div>
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="text-xs uppercase tracking-[0.32em] text-[var(--gray-light)]">Queries</div>
                <div className="mt-3 text-4xl font-bold text-[var(--white)]">{overviewMetrics.queries}</div>
              </div>
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <div className="text-xs uppercase tracking-[0.32em] text-[var(--gray-light)]">Unread</div>
                <div className="mt-3 text-4xl font-bold text-[var(--red)]">{overviewMetrics.unreadQueries}</div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <h2 className="text-xl font-bold">Recent products</h2>
                <div className="mt-4 space-y-3 text-sm text-[var(--gray-light)]">
                  {dashboardState.products.slice(0, 4).map((product) => (
                    <div key={product.id} className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] px-4 py-3">
                      <div>
                        <div className="font-bold text-[var(--white)]">{product.title}</div>
                        <div className="text-xs uppercase tracking-[0.24em] text-[var(--gray)]">{product.platform} · {product.category}</div>
                      </div>
                      <div className="text-right text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
                        <div>{product.price}</div>
                        <div className={product.status === "Active" ? "text-[var(--green)]" : "text-[var(--yellow)]"}>{product.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="catalogSurface rounded-[var(--radius-card)] border p-6">
                <h2 className="text-xl font-bold">Recent queries</h2>
                <div className="mt-4 space-y-3 text-sm text-[var(--gray-light)]">
                  {dashboardState.queries.slice(0, 4).map((query) => (
                    <div key={query.id} className="flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] px-4 py-3">
                      <div>
                        <div className="font-bold text-[var(--white)]">{query.name}</div>
                        <div className="text-xs uppercase tracking-[0.24em] text-[var(--gray)]">{query.subject}</div>
                      </div>
                      <div className={`text-xs uppercase tracking-[0.24em] ${query.status === "Unread" ? "text-[var(--red)]" : query.status === "Archived" ? "text-[var(--gray)]" : "text-[var(--green)]"}`}>
                        {query.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      <LeftThemeCable />
      <AdminSidebar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className={`flex-1 overflow-y-auto ${styles.dashboardMain}`}>
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="mx-auto max-w-6xl">
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--black)]" aria-busy="true" />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
