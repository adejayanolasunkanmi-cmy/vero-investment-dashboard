"use client";
import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SearchRemoveIcon } from "@hugeicons/core-free-icons";
import { assets, drivers } from "@/lib/data";
import type { DriverFilter } from "@/lib/types";
import { AssetLogo } from "./AssetLogo";
import { Tabs } from "./Tabs";
import { cn, fmtPct, fmtUsd } from "@/lib/utils";

export function PortfolioDriversTable({ query }: { query: string }) {
  const [filter, setFilter] = useState<DriverFilter>("all");
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drivers
      .map((d) => ({ ...d, asset: assets.find((a) => a.id === d.assetId)! }))
      .filter((r) => filter === "all" || (filter === "contributors" ? r.contribution > 0 : r.contribution <= 0))
      .filter((r) => !q || r.asset.name.toLowerCase().includes(q) || r.asset.ticker.toLowerCase().includes(q))
      .sort((a, b) => (filter === "distractors" ? a.contribution - b.contribution : b.contribution - a.contribution));
  }, [filter, query]);
  const max = Math.max(...drivers.map((d) => Math.abs(d.contribution)));

  return (
    <section className="rounded-card border border-line bg-soft p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl text-ink/80">Portfolio Drivers</h2>
        <Tabs label="Driver filter" value={filter} onChange={setFilter} items={[{ id: "all", label: "All Holdings" }, { id: "contributors", label: "Contributors" }, { id: "distractors", label: "Distractors" }]} />
      </div>
<div className="drivers-scroll mt-5 max-h-[270px] overflow-x-auto overflow-y-auto rounded-2xl border border-line bg-white p-4">
            <table className="w-full min-w-[560px] text-left">
          <thead className="text-sm font-normal text-muted">
            <tr><th className="pb-3 font-normal">Assets</th><th className="pb-3 font-normal">Contribution to Return</th><th className="pb-3 font-normal">Return</th><th className="pb-3 text-right font-normal">Portfolio Weight</th></tr>
          </thead>
          <tbody>
            {rows.map((r, index) => (
              <tr key={r.assetId} className="border-t border-line">
                <td className="py-3"><div className="flex items-center gap-3"><AssetLogo asset={r.asset} /><div><p className="font-medium">{r.asset.name}</p><p className="text-sm text-muted">{r.asset.ticker}</p></div></div></td>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <b className={cn("w-16 font-semibold", r.contribution >= 0 ? "text-gain" : "text-loss")}>{fmtUsd(r.contribution)}</b>
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-line"><div className={cn("h-full rounded-full", r.contribution >= 0 ? "bg-green-500" : "bg-red-500")} style={{ width: `${(Math.abs(r.contribution) / max) * 100}%` }} /></div>
                  </div>
                </td>
                <td className={cn("py-3 font-medium", r.ret >= 0 ? "text-gain" : "text-loss")}>{fmtPct(r.ret)}</td>
                <td className="py-3 text-right font-medium">{r.weight.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <div className="flex flex-col items-center gap-2 py-10 text-sm text-muted"><HugeiconsIcon icon={SearchRemoveIcon} size={24} strokeWidth={1.8} />No holdings in this view.</div>}
      </div>
    </section>
  );
}
