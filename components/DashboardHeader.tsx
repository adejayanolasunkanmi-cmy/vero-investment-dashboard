"use client";
import { Menu, Search } from "lucide-react";
import { NotificationPanel } from "./NotificationPanel";

export function DashboardHeader({ query, onQuery, onOpenMenu }: { query: string; onQuery: (q: string) => void; onOpenMenu: () => void }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <button onClick={onOpenMenu} aria-label="Open menu" className="mt-0.5 rounded-lg p-1.5 text-muted hover:bg-soft lg:hidden"><Menu size={22} /></button>
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Good Morning 🌤️, Wrighty</h1>
          <p className="mt-2 text-muted">Here&apos;s your Investment Portfolio for today.</p>
        </div>
      </div>
      <div className="flex w-full items-center gap-3 sm:w-auto">
        <label className="relative flex-1 sm:w-80 sm:flex-none">
          <span className="sr-only">Search assets</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search assets…"
            className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-4 text-[15px] outline-none placeholder:text-muted focus:border-brand-strong" />
        </label>
        <NotificationPanel />
      </div>
    </header>
  );
}
