export type TimeRange = "1Y" | "3Y" | "6Y" | "10Y";
export type AllocationView = "class" | "sector";
export type DriverFilter = "all" | "contributors" | "distractors";
export interface PerformancePoint { label: string; portfolio: number; benchmark: number }
export interface Asset {
  id: string;
  name: string;
  ticker: string;
  price: number;
  pl: number;
  color: string;
  glyph: string;
  quantity: number;
  averageBuyPrice: number;
}
export interface Driver { assetId: string; contribution: number; ret: number; weight: number }
export interface AllocationSlice { name: string; value: number; color: string }
export interface NotificationItem { id: string; title: string; body: string; time: string; unread: boolean }
export interface NavItem { id: string; label: string; icon: string }
