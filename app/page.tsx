"use client";
import { useMemo, useState } from "react";
import { Wallet, Coins, CalendarDays, ShieldCheck } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { PortfolioMetricCard } from "@/components/PortfolioMetricCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { HoldingsPanel } from "@/components/HoldingsPanel";
import { AllocationChart } from "@/components/AllocationChart";
import { PortfolioDriversTable } from "@/components/PortfolioDriversTable";
import { assets } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Page() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? assets.filter((a) => a.name.toLowerCase().includes(q) || a.ticker.toLowerCase().includes(q)) : assets;
  }, [query]);

  return (
    <div className="min-h-screen">
      <AppSidebar active={active} onNavigate={setActive} collapsed={collapsed} onToggleCollapsed={() => setCollapsed((c) => !c)} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <main className={cn("p-3 transition-all duration-200 sm:p-5 lg:py-5 lg:pr-5", collapsed ? "lg:pl-[88px]" : "lg:pl-[290px]")}>
        <div className="page-enter rounded-[32px] border border-line bg-white p-4 sm:p-8">
          {active !== "dashboard" ? (
            <>
              <DashboardHeader query={query} onQuery={setQuery} onOpenMenu={() => setMobileOpen(true)} />
              <div className="mt-8 rounded-3xl border border-dashed border-line py-24 text-center text-muted">
                <p className="text-lg font-medium text-ink capitalize">{active}</p>
                <p className="mt-1">This section isn&apos;t built yet. Go back to the dashboard to see your portfolio.</p>
                <button onClick={() => setActive("dashboard")} className="mt-5 rounded-xl bg-brand-tint px-4 py-2 text-sm font-medium text-brand-strong">Back to dashboard</button>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <DashboardHeader query={query} onQuery={setQuery} onOpenMenu={() => setMobileOpen(true)} />
              <div className="stagger-in grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <PortfolioMetricCard title="Total Portfolio Value" value="$20,000" icon={Wallet} trend={{ value: "10%", text: "vs last month" }} />
                <PortfolioMetricCard title="Dividend Income" value="$2,840.60" icon={Coins} note="Last 12 months" />
                <PortfolioMetricCard title="Month Return" value="$13,420.60" icon={CalendarDays} trend={{ value: "+4.82%", text: "this month" }} />
                <PortfolioMetricCard title="Portfolio's Risk" value="14.2%" icon={ShieldCheck} badge="Moderate" note="· 1Y Volatility" />
              </div>
              <div className="stagger-in grid gap-6 xl:grid-cols-[1.75fr_1fr]">
                <PerformanceChart />
                <HoldingsPanel assets={filtered} filtered={query.trim().length > 0} />
              </div>
              <div className="stagger-in grid gap-6 xl:grid-cols-[1fr_1.45fr]">
                <AllocationChart />
                <PortfolioDriversTable query={query} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
