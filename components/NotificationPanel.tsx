"use client";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Notification03Icon } from "@hugeicons/core-free-icons";
import { notifications as seed } from "@/lib/data";
import { cn } from "@/lib/utils";

export function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(seed);
  const ref = useRef<HTMLDivElement>(null);
  const unread = items.some((n) => n.unread);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label="Notifications" aria-expanded={open}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-tint text-brand-strong transition-colors hover:bg-blue-100">
        <HugeiconsIcon icon={Notification03Icon} size={20} strokeWidth={1.8} />
        {unread && <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-brand-tint" />}
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-3 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-line bg-white p-2 shadow-lg">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="font-semibold">Notifications</p>
            <button onClick={() => setItems((l) => l.map((n) => ({ ...n, unread: false })))} className="text-sm text-brand-strong hover:underline">Mark all as read</button>
          </div>
          {items.length === 0 ? <p className="px-3 py-6 text-center text-sm text-muted">You&apos;re all caught up.</p> : (
            <ul>
              {items.map((n) => (
                <li key={n.id} className="flex gap-3 rounded-xl px-3 py-3 hover:bg-soft">
                  <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", n.unread ? "bg-brand-strong" : "bg-transparent")} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-sm text-muted">{n.body}</p>
                    <p className="mt-1 text-xs text-muted">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
