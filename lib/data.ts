import type { Asset, Driver, AllocationSlice, NotificationItem, PerformancePoint, TimeRange, AllocationView } from "./types";

// Mock data only. Nothing here is live or real investment data.
export const assets: Asset[] = [
  { id: "sol", name: "Solana", ticker: "SOL", price: 400.5, pl: 5.9, color: "#6B5B12", glyph: "≡", quantity: 10, averageBuyPrice: 378.19 },
  { id: "aapl", name: "Apple", ticker: "AAPL", price: 600, pl: 12.7, color: "#111111", glyph: "", quantity: 5, averageBuyPrice: 532.42 },
  { id: "nvda", name: "NVIDIA", ticker: "NVDA", price: 10000, pl: 6.2, color: "#2FA10F", glyph: "N", quantity: 2, averageBuyPrice: 9416.20 },
  { id: "amzn", name: "Amazon", ticker: "AMZN", price: 500, pl: 13.9, color: "#F26A0A", glyph: "a", quantity: 8, averageBuyPrice: 439.03 },
  { id: "tsla", name: "Tesla", ticker: "TSLA", price: 245.3, pl: -4.1, color: "#B91C1C", glyph: "T", quantity: 6, averageBuyPrice: 255.78 },
  { id: "msft", name: "Microsoft", ticker: "MSFT", price: 415.2, pl: 2.4, color: "#2563EB", glyph: "M", quantity: 4, averageBuyPrice: 405.47 },
];

export const drivers: Driver[] = [
  { assetId: "sol", contribution: 400.5, ret: 31.2, weight: 18.5 },
  { assetId: "aapl", contribution: 100, ret: 14.8, weight: 18.5 },
  { assetId: "nvda", contribution: 340, ret: 18.4, weight: 18.5 },
  { assetId: "amzn", contribution: 500, ret: 12.7, weight: 18.5 },
  { assetId: "tsla", contribution: -85.4, ret: -4.1, weight: 12.0 },
  { assetId: "msft", contribution: 42.2, ret: 2.4, weight: 14.0 },
];

export const allocations: Record<AllocationView, AllocationSlice[]> = {
  class: [
    { name: "Stocks", value: 27, color: "#EC7063" },
    { name: "ETFs", value: 19, color: "#CDE860" },
    { name: "Bonds", value: 16, color: "#62EBC4" },
    { name: "Cash", value: 14, color: "#5C9BEA" },
    { name: "R. Estate", value: 12, color: "#EBC85E" },
    { name: "Equities", value: 12, color: "#E862E3" },
  ],
  sector: [
    { name: "Technology", value: 34, color: "#5C9BEA" },
    { name: "Healthcare", value: 18, color: "#62EBC4" },
    { name: "Finance", value: 16, color: "#EBC85E" },
    { name: "Energy", value: 12, color: "#EC7063" },
    { name: "Consumer", value: 12, color: "#CDE860" },
    { name: "Real Estate", value: 8, color: "#E862E3" },
  ],
};

export const notifications: NotificationItem[] = [
  { id: "1", title: "Dividend received", body: "AAPL paid $42.10 to your account.", time: "2h ago", unread: true },
  { id: "2", title: "Allocation drift", body: "Stocks are 3% above your target weight.", time: "Yesterday", unread: true },
  { id: "3", title: "Monthly statement ready", body: "Your November statement is available.", time: "Dec 1", unread: false },
];

// Deterministic pseudo-random so SSR and client agree.
function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
}
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function build(points: number, seed: number, drift: number, vol: number, label: (i: number) => string): PerformancePoint[] {
  const rnd = seeded(seed);
  let p = 0, b = 0;
  return Array.from({ length: points }, (_, i) => {
    const shock = (rnd() - 0.5) * vol;
    p += drift + shock;
    b += drift * 0.9 + shock * 0.85 + (rnd() - 0.5) * vol * 0.2;
    return { label: label(i), portfolio: +p.toFixed(2), benchmark: +b.toFixed(2) };
  });
}

export const performance: Record<TimeRange, PerformancePoint[]> = {
  "1Y": build(12, 7, 0.25, 3.2, (i) => MONTHS[i]),
  "3Y": build(12, 21, 1.6, 5, (i) => `Q${(i % 4) + 1} ${2024 + Math.floor(i / 4)}`),
  "6Y": build(12, 33, 3.1, 8, (i) => `${2021 + Math.floor(i / 2)} H${(i % 2) + 1}`),
  "10Y": build(10, 45, 6.5, 12, (i) => `${2017 + i}`),
};

export const rangeSummary = (r: TimeRange) => {
  const d = performance[r];
  const last = d[d.length - 1];
  return { portfolio: last.portfolio, benchmark: last.benchmark };
};

export const allocationTotals: Record<AllocationView, string> = { class: "+10%", sector: "+10%" };
