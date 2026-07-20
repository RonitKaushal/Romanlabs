"use client";

import { useMemo, useState } from "react";
import { Archive, CheckCircle2, Mail, Trash2 } from "lucide-react";
import type { AdminQuery } from "./dashboard-data";

interface QueriesManagerProps {
  queries: AdminQuery[];
  onMarkRead: (id: string) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

type QueryFilter = "all" | AdminQuery["status"];

const filters: Array<{ key: QueryFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "Unread", label: "Unread" },
  { key: "Read", label: "Read" },
  { key: "Archived", label: "Archived" },
];

export default function QueriesManager({ queries, onMarkRead, onArchive, onDelete }: QueriesManagerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<QueryFilter>("all");

  const visibleQueries = useMemo(() => queries.filter((query) => filter === "all" || query.status === filter), [filter, queries]);

  const selectedQuery = visibleQueries.find((query) => query.id === selectedId) ?? visibleQueries[0] ?? null;

  const unreadCount = queries.filter((query) => query.status === "Unread").length;
  const archivedCount = queries.filter((query) => query.status === "Archived").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <span className="glassBadge inline-flex px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Contact queue</span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Incoming queries</h1>
            <p className="text-sm text-[var(--gray)]">Review and triage contact requests from the public form.</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--white)]">{queries.length}</strong>
            Total
          </div>
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--red)]">{unreadCount}</strong>
            Unread
          </div>
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--gray-light)]">{archivedCount}</strong>
            Archived
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const isActive = filter === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`glassBadge px-4 py-2 text-xs uppercase tracking-[0.28em] transition-colors ${isActive ? "text-[var(--green)]" : "text-[var(--gray-light)] hover:text-[var(--white)]"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-3">
          {visibleQueries.map((query) => {
            const isActive = query.id === selectedQuery?.id;

            return (
              <button
                key={query.id}
                type="button"
                onClick={() => setSelectedId(query.id)}
                className={`w-full rounded-[var(--radius-card)] border p-5 text-left transition-all ${isActive ? "border-[var(--green)] bg-[rgba(200,255,0,0.06)]" : "border-[rgba(247,249,244,0.12)] catalogSurface hover:border-[rgba(247,249,244,0.24)]"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-lg font-bold text-[var(--white)]">{query.name}</h2>
                      <span className={`inline-flex border px-2 py-1 text-[10px] uppercase tracking-[0.22em] ${query.status === "Unread" ? "border-[var(--red)] text-[var(--red)]" : query.status === "Read" ? "border-[var(--green)] text-[var(--green)]" : "border-[var(--gray)] text-[var(--gray-light)]"}`}>
                        {query.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--gray-light)]">{query.subject}</p>
                    <p className="mt-3 line-clamp-2 text-sm text-[var(--gray)]">{query.message}</p>
                  </div>

                  <div className="text-right text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
                    <div>{query.date}</div>
                    <div className="mt-1 text-[var(--gray)]">{query.budget}</div>
                  </div>
                </div>
              </button>
            );
          })}

          {visibleQueries.length === 0 && <div className="catalogSurface rounded-[var(--radius-card)] border p-8 text-center text-sm text-[var(--gray)]">No queries match the selected filter.</div>}
        </div>

        <aside className="catalogSurface rounded-[var(--radius-card)] border p-6">
          {selectedQuery ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Selected request</p>
                  <h2 className="mt-2 text-2xl font-bold">{selectedQuery.subject}</h2>
                </div>

                <span className={`inline-flex border px-2 py-1 text-[10px] uppercase tracking-[0.22em] ${selectedQuery.status === "Unread" ? "border-[var(--red)] text-[var(--red)]" : selectedQuery.status === "Read" ? "border-[var(--green)] text-[var(--green)]" : "border-[var(--gray)] text-[var(--gray-light)]"}`}>
                  {selectedQuery.status}
                </span>
              </div>

              <div className="grid gap-3 text-sm text-[var(--gray-light)]">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[var(--green)]" />
                  {selectedQuery.name} · {selectedQuery.email}
                </div>
                <div>Budget: {selectedQuery.budget}</div>
                <div>Date: {selectedQuery.date}</div>
              </div>

              <div className="rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] bg-[rgba(255,255,255,0.02)] p-4 text-sm leading-7 text-[var(--white)]">
                {selectedQuery.message}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button type="button" onClick={() => onMarkRead(selectedQuery.id)} className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] border border-[rgba(200,255,0,0.45)] px-4 py-3 text-xs uppercase tracking-[0.24em] text-[var(--green)] transition-colors hover:bg-[var(--green)] hover:text-[var(--black)]">
                  <CheckCircle2 size={16} />
                  Mark read
                </button>
                <button type="button" onClick={() => onArchive(selectedQuery.id)} className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] border border-[rgba(247,249,244,0.12)] px-4 py-3 text-xs uppercase tracking-[0.24em] text-[var(--gray-light)] transition-colors hover:text-[var(--white)]">
                  <Archive size={16} />
                  Archive
                </button>
                <button type="button" onClick={() => onDelete(selectedQuery.id)} className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] border border-[rgba(255,59,59,0.35)] px-4 py-3 text-xs uppercase tracking-[0.24em] text-[var(--red)] transition-colors hover:bg-[var(--red)] hover:text-[var(--white)]">
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center text-sm text-[var(--gray)]">
              <Mail size={28} className="mb-3 text-[var(--gray-light)]" />
              <p>Select a query to inspect the full message.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
