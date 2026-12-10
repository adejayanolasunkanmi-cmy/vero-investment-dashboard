"use client";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  SearchRemoveIcon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import type { Asset } from "@/lib/types";
import { AssetLogo } from "./AssetLogo";
import { fmtPct, fmtUsd, cn } from "@/lib/utils";
export function HoldingsPanel({
  assets,
  filtered,
  onViewAll,
}: {
  assets: Asset[];
  filtered: boolean;
  onViewAll?: () => void;
}) {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

const rows = assets.slice(0, 5);
  const dismissAsset = () => {
    triggerRef.current?.focus();
    setSelectedAsset(null);
  };

  useEffect(() => {
    if (!selectedAsset) return;

    closeRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissAsset();
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [selectedAsset]);

  return (
    <section className="dashboard-card flex h-full flex-col rounded-card border border-line bg-soft p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl text-ink/80">Holdings</h2>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          View all <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
        </button>
      </div>

      <div className="mt-5 flex min-h-0 flex-1 flex-col rounded-2xl border border-line bg-white p-4">
        <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-1 pb-3 text-sm text-muted">
          <span>Asset</span>
          <span className="w-20 text-right">Price</span>
          <span className="w-16 text-right">P/L</span>
        </div>

<ul className="divide-y divide-line">
            {rows.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setSelectedAsset(a);
                }}
                aria-label={`View details for ${a.name} (${a.ticker})`}
                className="interactive-row grid w-full grid-cols-[1fr_auto_auto] items-center gap-4 py-3 text-left"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <AssetLogo asset={a} />

                  <span className="min-w-0">
                    <span className="block truncate font-medium">{a.name}</span>
                    <span className="block text-sm text-muted">{a.ticker}</span>
                  </span>
                </span>

                <span className="w-20 text-right font-medium">
                  {fmtUsd(a.price)}
                </span>

                <span
                  className={cn(
                    "w-16 rounded-lg px-2 py-1.5 text-center text-sm",
                    a.pl >= 0
                      ? "bg-gain-tint text-gain"
                      : "bg-loss-tint text-loss"
                  )}
                >
                  {fmtPct(a.pl)}
                </span>
              </button>
            </li>
          ))}

          {rows.length === 0 && (
            <li className="flex h-full flex-col items-center justify-center gap-2 py-10 text-center text-sm text-muted">
              <HugeiconsIcon icon={SearchRemoveIcon} size={24} strokeWidth={1.8} />
              {filtered ? "No assets match your search." : "No holdings available."}
            </li>
          )}
        </ul>
      </div>

      {selectedAsset &&
        (() => {
          const marketValue =
            selectedAsset.price * selectedAsset.quantity;

          const profitLoss =
            (selectedAsset.price - selectedAsset.averageBuyPrice) *
            selectedAsset.quantity;

          return (
            <div
              className="detail-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-[2px]"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) dismissAsset();
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="asset-detail-title"
                className="detail-dialog w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-2xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <AssetLogo asset={selectedAsset} size={52} />

                    <div>
                      <h3
                        id="asset-detail-title"
                        className="text-xl font-semibold"
                      >
                        {selectedAsset.name}
                      </h3>

                      <p className="text-sm text-muted">
                        {selectedAsset.ticker}
                      </p>
                    </div>
                  </div>

                  <button
                    ref={closeRef}
                    type="button"
                    onClick={dismissAsset}
                    aria-label="Close asset details"
                    className="rounded-full p-2 text-muted transition-colors hover:bg-soft hover:text-ink"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.8} />
                  </button>
                </div>

                <dl className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Current price</dt>
                    <dd className="mt-1 text-lg font-semibold tabular-nums">
                      {fmtUsd(selectedAsset.price)}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Quantity owned</dt>
                    <dd className="mt-1 text-lg font-semibold tabular-nums">
                      {selectedAsset.quantity}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Average buy price</dt>
                    <dd className="mt-1 text-lg font-semibold tabular-nums">
                      {fmtUsd(selectedAsset.averageBuyPrice)}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Market value</dt>
                    <dd className="mt-1 text-lg font-semibold tabular-nums">
                      {fmtUsd(marketValue)}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Total profit / loss</dt>
                    <dd
                      className={cn(
                        "mt-1 text-lg font-semibold tabular-nums",
                        profitLoss >= 0 ? "text-gain" : "text-loss"
                      )}
                    >
                      {profitLoss >= 0 ? "+" : "-"}
                      {fmtUsd(Math.abs(profitLoss))}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-soft p-4">
                    <dt className="text-sm text-muted">Return</dt>
                    <dd
                      className={cn(
                        "mt-1 text-lg font-semibold tabular-nums",
                        selectedAsset.pl >= 0 ? "text-gain" : "text-loss"
                      )}
                    >
                      {fmtPct(selectedAsset.pl)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-muted">
                  Values shown are sample dashboard data, not live market information.
                </p>
              </div>
            </div>
          );
        })()}
    </section>
  );
}