"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  GridViewIcon as LayoutGrid,
  ChartLineData01Icon as LineChart,
  ChartCandlestickIcon as CandlestickChart,
  Activity01Icon as Activity,
  ChartBarLineIcon as BarChart3,
  Bookmark01Icon as Bookmark,
  FileSearchIcon as FileSearch,
  Cancel01Icon,
  SidebarLeft01Icon as SidebarLeft
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
const overview = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "portfolio", label: "Portfolio", icon: LineChart },
  { id: "markets", label: "Markets", icon: CandlestickChart },
  { id: "activity", label: "Activity", icon: Activity },
  { id: "insights", label: "Insights", icon: BarChart3 },
];
const tools = [
  { id: "watchlist", label: "Watchlist", icon: Bookmark },
  { id: "research", label: "Research", icon: FileSearch },
];

interface Props {
  active: string; onNavigate: (id: string) => void;
  collapsed: boolean; onToggleCollapsed: () => void;
  mobileOpen: boolean; onCloseMobile: () => void;
}

function NavGroup({ title, items, active, collapsed, onNavigate }: {
  title: string; items: typeof overview; active: string; collapsed: boolean; onNavigate: (id: string) => void;
}) {
  return (
    <div>
      {!collapsed && <p className="mb-3 px-4 text-xs font-semibold text-muted">{title}</p>}
      <ul className="space-y-1.5">
        {items.map(({ id, label, icon: Icon }) => {
          const on = active === id;
          return (
            <li key={id}>
              <button
                onClick={() => onNavigate(id)} aria-current={on ? "page" : undefined} title={label}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[15px] transition-colors",
                  collapsed && "justify-center px-0",
                  on ? "bg-white font-medium text-brand-strong shadow-sm ring-1 ring-line" : "text-muted hover:bg-white/70 hover:text-ink"
                )}
              >
<HugeiconsIcon icon={Icon} size={18} strokeWidth={1.8} />
                {!collapsed && label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export function AppSidebar({ active, onNavigate, collapsed, onToggleCollapsed, mobileOpen, onCloseMobile }: Props) {
  const nav = (id: string) => { onNavigate(id); onCloseMobile(); };
  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={onCloseMobile} aria-hidden />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col bg-canvas p-5 transition-all duration-200 lg:z-10",
          mobileOpen ? "translate-x-0 shadow-xl" : "-translate-x-full lg:translate-x-0",
          collapsed ? "w-72 lg:w-[88px]" : "w-72"
        )}
      >
        <div className={cn("mb-10 mt-2 flex items-center justify-between px-2", collapsed && "lg:justify-center")}>
          <span className={cn("text-[40px] font-extrabold leading-none tracking-tight text-brand", collapsed && "lg:text-2xl")}>
            {collapsed ? <span className="hidden lg:inline">V</span> : null}
            <span className={cn(collapsed && "lg:hidden")}>Vero</span>
          </span>
          <button onClick={onToggleCollapsed} aria-label="Toggle sidebar" className={cn("hidden rounded-lg p-1.5 text-muted hover:bg-white lg:block", collapsed && "lg:hidden")}>
<HugeiconsIcon icon={SidebarLeft} size={20} />
       </button>
          <button onClick={onCloseMobile} aria-label="Close menu" className="rounded-lg p-1.5 text-muted hover:bg-white lg:hidden"><HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.8} /></button>
        </div>
        {collapsed && (
          <button onClick={onToggleCollapsed} aria-label="Expand sidebar" className="mb-6 hidden self-center rounded-lg p-1.5 text-muted hover:bg-white lg:block"><HugeiconsIcon icon={SidebarLeft} size={20} /></button>
        )}
        <nav className="space-y-9" aria-label="Main">
          <NavGroup title="Overview" items={overview} active={active} collapsed={collapsed} onNavigate={nav} />
          <NavGroup title="Tools" items={tools} active={active} collapsed={collapsed} onNavigate={nav} />
        </nav>
        <div className="mt-auto flex items-center gap-3 px-1">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">WM</span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold">Wrighty Mark</p>
              <p className="truncate text-xs text-muted">wrightymark@outlook.com</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
