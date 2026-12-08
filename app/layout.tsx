import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Vero · Investment Dashboard", description: "Portfolio overview" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
