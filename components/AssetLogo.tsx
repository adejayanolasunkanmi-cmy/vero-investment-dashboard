import type { Asset } from "@/lib/types";
export function AssetLogo({ asset, size = 48 }: { asset: Asset; size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{ width: size, height: size, background: asset.color, fontSize: size * 0.4 }}
    >
      {asset.glyph}
    </span>
  );
}
