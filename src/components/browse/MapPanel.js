"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import SpaceImage from "@/components/space/SpaceImage";
import { chargeTag, freeText, spaceKicker, priceText } from "@/lib/format";

// Leaflet needs the browser, so it loads on the client only
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center bg-surface label-mono text-text-muted">Loading map…</div>,
});

/** Map with price markers and the selected-space card. */
export default function MapPanel({ spaces, label, selectedId, onSelect, className = "" }) {
  const selected = spaces.find((s) => s.id === selectedId) || spaces[0];

  return (
    <aside aria-label="Map of listed spaces" className={`rounded-md border border-ink overflow-hidden bg-surface-card ${className}`}>
      <div className="bg-ink text-white px-4 py-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime" aria-hidden="true" />
          <span className="label-mono">{label}</span>
        </span>
        <span className="label-mono text-text-soft">{spaces.length} on map</span>
      </div>

      <div className="relative aspect-[4/3] isolate">
        <LeafletMap spaces={spaces} selectedId={selected?.id} onSelect={onSelect} />
      </div>

      {selected ? (
        <div className="p-4 border-t border-outline flex flex-col gap-3">
          <div className="flex gap-3">
            <div className="relative w-16 h-16 rounded overflow-hidden border border-outline shrink-0">
              <SpaceImage space={selected} sizes="64px" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2">
                <Link href={`/space/${selected.id}`} className="font-display text-title-md truncate hover:underline">{selected.title}</Link>
                <span className="font-mono text-mono-md font-semibold shrink-0">{priceText(selected)}</span>
              </div>
              <p className="text-body-sm text-text-muted truncate">{spaceKicker(selected)} · {freeText(selected)}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline">
            {chargeTag(selected) ? <Tag icon="bolt">{chargeTag(selected)}</Tag> : <Tag tone="plain">Parking only</Tag>}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" icon="directions" href={`https://www.openstreetmap.org/directions?to=${selected.lat}%2C${selected.lng}`} external>
                Directions
              </Button>
              <Button size="sm" href={`/space/${selected.id}#contact`}>Contact Owner</Button>
            </div>
          </div>
        </div>
      ) : (
        <p className="p-4 border-t border-outline text-body-sm text-text-muted">No spaces match these filters.</p>
      )}
    </aside>
  );
}
