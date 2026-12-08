"use client";
import { useEffect, useState } from "react";
import { Info, ArrowUpRight, type LucideIcon } from "lucide-react";

interface Props { title: string; value: string; icon: LucideIcon; trend?: { value: string; text: string }; note?: string; badge?: string }

function useAnimatedValue(value: string) {
  const match = value.match(/^([^0-9-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  const numeric = match ? Number(match[2].replace(/,/g, "")) : Number.NaN;
  const decimals = match?.[2].split(".")[1]?.length ?? 0;
  const [current, setCurrent] = useState(numeric);

  useEffect(() => {
    if (!Number.isFinite(numeric)) return;
    const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionReduced) {
      setCurrent(numeric);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 850;
    setCurrent(0);

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(numeric * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [numeric]);

  if (!match || !Number.isFinite(numeric)) return value;
  return `${match[1]}${current.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${match[3]}`;
}

export function PortfolioMetricCard({ title, value, icon: Icon, trend, note, badge }: Props) {
  const animatedValue = useAnimatedValue(value);

  return (
    <div className="dashboard-card rounded-3xl border border-line bg-soft p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <p className="flex items-center gap-2 text-[15px] text-ink/80">{title}<Info size={13} className="text-muted" /></p>
        <Icon size={22} strokeWidth={1.5} className="text-ink/70" />
      </div>
      <p className="mt-4 text-[28px] font-bold tracking-tight tabular-nums" aria-label={value}>{animatedValue}</p>
      <div className="mt-4 flex items-center gap-2 text-[15px] text-muted">
        {trend && (<>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gain text-white"><ArrowUpRight size={12} /></span>
          <span><b className="font-semibold text-gain">{trend.value}</b> {trend.text}</span>
        </>)}
        {badge && <span className="rounded-md bg-warn-tint px-2 py-0.5 font-medium text-warn">{badge}</span>}
        {note && <span>{note}</span>}
      </div>
    </div>
  );
}
