"use client";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { allocations } from "@/lib/data";
import type { AllocationView } from "@/lib/types";
import { Tabs } from "./Tabs";

export function AllocationChart() {
  const [view, setView] = useState<AllocationView>("class");
  const data = allocations[view];
  return (
    <section className="dashboard-card rounded-card border border-line bg-soft p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl text-ink/80">Allocation</h2>
        <Tabs label="Allocation view" value={view} onChange={setView} items={[{ id: "class", label: "Assets Class" }, { id: "sector", label: "Sectors" }]} />
      </div>
      <div className="mt-5 grid items-center gap-4 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[1fr_auto]">
        <div className="relative mx-auto h-[250px] w-full max-w-[290px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart key={view}>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="100%" paddingAngle={3} cornerRadius={8} stroke="none" startAngle={90} endAngle={-270} isAnimationActive animationDuration={700}>
                {data.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={(v: number, n: string) => [`${v}%`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-sm text-muted">Total value</p>
            <p className="text-3xl font-bold tracking-tight">$20,000</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-gain"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-gain text-white"><HugeiconsIcon icon={ArrowUpRight01Icon} size={12} strokeWidth={1.8} /></span>10%</p>
          </div>
        </div>
        <ul className="space-y-3 sm:min-w-[170px]">
          {data.map((d) => (
            <li key={d.name} className="flex items-center gap-3 text-[15px]">
              <i className="h-4 w-4 rounded" style={{ background: d.color }} />
              <span className="flex-1 text-ink/70">{d.name}</span>
              <b className="font-semibold">{d.value}%</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
