"use client";
import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipProps } from "recharts";
import { performance, rangeSummary } from "@/lib/data";
import type { TimeRange } from "@/lib/types";
import { fmtPct, cn } from "@/lib/utils";

const RANGES: TimeRange[] = ["1Y", "3Y", "6Y", "10Y"];

function ChartTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  const p = payload.find((x) => x.dataKey === "portfolio")?.value ?? 0;
  const b = payload.find((x) => x.dataKey === "benchmark")?.value ?? 0;
  return (
    <div className="rounded-xl bg-slate-600/95 px-3 py-2 text-xs text-white shadow-lg">
      <p className="mb-1 text-slate-200">{label}</p>
      <p className="flex justify-between gap-6"><span className="text-slate-200">Performance</span><b>{fmtPct(p)}</b></p>
      <p className="flex justify-between gap-6"><span className="text-slate-200">Benchmark</span><b>{fmtPct(b)}</b></p>
    </div>
  );
}

export function PerformanceChart() {
  const [range, setRange] = useState<TimeRange>("1Y");
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 350); return () => clearTimeout(t); }, [range]);
  const data = performance[range];
  const s = rangeSummary(range);

  return (
    <section className="dashboard-card rounded-card border border-line bg-soft p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl text-ink/80">Performance vs Benchmark</h2>
        <div role="group" aria-label="Time range" className="inline-flex overflow-hidden rounded-lg border border-line bg-white">
          {RANGES.map((r) => (
            <button key={r} onClick={() => setRange(r)} aria-pressed={range === r}
              className={cn("px-4 py-2 text-sm transition-colors", range === r ? "bg-brand-tint font-medium text-brand-strong" : "text-ink/70 hover:bg-soft")}>{r}</button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] text-muted">
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-green-600" />Performance <b className="text-gain">{fmtPct(s.portfolio)}</b></span>
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-gray-400" />S&amp;P 500 <b className="text-gain">{fmtPct(s.benchmark)}</b></span>
      </div>
      <div className="mt-4 h-[300px] rounded-2xl border border-line bg-white p-3 sm:h-[340px]">
        {loading ? <div className="skeleton h-full w-full" /> : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 12, left: -8, bottom: 0 }} accessibilityLayer>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} interval="preserveStartEnd" minTickGap={16} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} tickFormatter={(v) => `${v > 0 ? "+" : ""}${v}%`} width={52} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#9CA3AF", strokeWidth: 1, strokeDasharray: "4 4" }} />
              <Line type="monotone" dataKey="benchmark" stroke="#9CA3AF" strokeWidth={1.5} strokeDasharray="4 3" dot={false} activeDot={false} isAnimationActive />
              <Line type="monotone" dataKey="portfolio" stroke="#16A34A" strokeWidth={2.5} dot={false} activeDot={{ r: 7, fill: "#111", stroke: "#fff", strokeWidth: 3 }} isAnimationActive />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
