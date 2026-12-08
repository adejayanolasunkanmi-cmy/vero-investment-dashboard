import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F2F2F3",
        surface: "#FFFFFF",
        soft: "#F8F8F9",
        line: "#E8E8EB",
        ink: "#0F1115",
        muted: "#6B7280",
        brand: { DEFAULT: "#4A6FA5", strong: "#3563C9", tint: "#EAF0FB" },
        gain: { DEFAULT: "#15803D", tint: "#E6F6EC" },
        loss: { DEFAULT: "#DC2626", tint: "#FDECEC" },
        warn: { DEFAULT: "#8A6A00", tint: "#FFF3C4" },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "sans-serif"],
      },
      borderRadius: { card: "28px" },
    },
  },
  plugins: [],
};
export default config;
