"use client";
import { useMemo, useState } from "react";
import {
  Wallet01Icon,
  Coins01Icon,
  CalendarDaysIcon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import { AppSidebar } from "@/components/AppSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { PortfolioMetricCard } from "@/components/PortfolioMetricCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { HoldingsPanel } from "@/components/HoldingsPanel";
import { AssetLogo } from "@/components/AssetLogo";
import { AllocationChart } from "@/components/AllocationChart";
import { PortfolioDriversTable } from "@/components/PortfolioDriversTable";
import { assets } from "@/lib/data";
import { cn, fmtPct, fmtUsd } from "@/lib/utils";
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
              
{active === "holdings" ? (
  <div className="mt-8 space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-semibold text-ink">All Holdings</h1>
        <p className="mt-1 text-sm text-muted">
          Showing {filtered.length} of {assets.length} assets in your portfolio.
        </p>
      </div>

      <button
        onClick={() => setActive("dashboard")}
        className="rounded-xl border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-soft"
      >
        Back to dashboard
      </button>
    </div>

    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-soft text-sm text-muted">
            <tr>
              <th className="px-5 py-4 font-medium">Asset</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Quantity</th>
              <th className="px-5 py-4 font-medium">Average Buy Price</th>
              <th className="px-5 py-4 font-medium">Market Value</th>
              <th className="px-5 py-4 font-medium">Total P/L</th>
              <th className="px-5 py-4 font-medium">Return</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((asset) => {
              const marketValue = asset.price * asset.quantity;
              const profitLoss =
                (asset.price - asset.averageBuyPrice) * asset.quantity;

              return (
                <tr key={asset.id} className="border-t border-line">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <AssetLogo asset={asset} />
                      <div>
                        <p className="font-medium text-ink">{asset.name}</p>
                        <p className="text-sm text-muted">{asset.ticker}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {fmtUsd(asset.price)}
                  </td>
                  <td className="px-5 py-4">{asset.quantity}</td>
                  <td className="px-5 py-4">
                    {fmtUsd(asset.averageBuyPrice)}
                  </td>
                  <td className="px-5 py-4 font-medium">
                    {fmtUsd(marketValue)}
                  </td>
                  <td className={`px-5 py-4 font-medium ${profitLoss >= 0 ? "text-gain" : "text-loss"}`}>
                    {fmtUsd(profitLoss)}
                  </td>
                  <td className={`px-5 py-4 font-medium ${asset.pl >= 0 ? "text-gain" : "text-loss"}`}>
                    {fmtPct(asset.pl)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted">
          No matching assets found.
        </p>
      )}
    </div>
  </div>
) : (
  <div className="mt-8 rounded-3xl border border-dashed border-line py-24 text-center text-muted">
    <p className="text-lg font-medium text-ink capitalize">{active}</p>
    <p className="mt-1">
      This section isn&apos;t built yet. Go back to the dashboard to see your portfolio.
    </p>
    <button
      onClick={() => setActive("dashboard")}
      className="mt-5 rounded-xl bg-brand-tint px-4 py-2 text-sm font-medium text-brand-strong"
    >
      Back to dashboard
    </button>
  </div>
)}

            </>
          ) : (
            <div className="space-y-6">
              <DashboardHeader query={query} onQuery={setQuery} onOpenMenu={() => setMobileOpen(true)} />
              <div className="stagger-in grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <PortfolioMetricCard title="Total Portfolio Value" value="$20,000" icon={Wallet01Icon} trend={{ value: "10%", text: "vs last month" }} />
                <PortfolioMetricCard title="Dividend Income" value="$2,840.60" icon={Coins01Icon} note="Last 12 months" />
                <PortfolioMetricCard title="Month Return" value="$13,420.60" icon={CalendarDaysIcon} trend={{ value: "+4.82%", text: "this month" }} />
                <PortfolioMetricCard title="Portfolio's Risk" value="14.2%" icon={Shield01Icon} badge="Moderate" note="· 1Y Volatility" />
              </div>
              <div className="stagger-in grid gap-6 xl:grid-cols-[1.75fr_1fr]">
                <PerformanceChart />
                <HoldingsPanel
  assets={filtered}
  filtered={query.trim().length > 0}
  onViewAll={() => setActive("holdings")}
/>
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
