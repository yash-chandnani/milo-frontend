import Link from "next/link";
import { priceText } from "@/lib/format";

export default function AiResultCard({ space, onOpen }) {
  return (
    <Link href={`/space/${space.id}`} onClick={onOpen} className="block rounded border border-outline bg-surface-card px-3 py-2.5 hover:border-ink transition-colors duration-state">
      <span className="flex justify-between gap-2">
        <strong className="font-display text-[15px] truncate">{space.title}</strong>
        <span className="font-mono text-[12px] font-semibold whitespace-nowrap">{priceText(space)}</span>
      </span>
      <span className="label-mono text-text-muted">
        {space.kind === "EV charging" ? "EV" : "Parking"} · {space.area} · {space.free} free
        {space.distanceKm != null ? ` · ${space.distanceKm} km` : ""}
      </span>
    </Link>
  );
}
