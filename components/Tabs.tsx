"use client";
import { cn } from "@/lib/utils";
export function Tabs<T extends string>({ items, value, onChange, label }: {
  items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-xl bg-soft p-1 ring-1 ring-line">
      {items.map((t) => (
        <button
          key={t.id} role="tab" aria-selected={value === t.id} onClick={() => onChange(t.id)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-sm transition-colors",
            value === t.id ? "bg-brand-tint font-medium text-brand-strong" : "text-ink/70 hover:text-ink"
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
