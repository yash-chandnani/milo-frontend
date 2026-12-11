import Image from "next/image";
import Tag from "@/components/ui/Tag";
import { PARKING_FALLBACK, EV_FALLBACK } from "@/lib/format";

/** Live preview of the card drivers will see. */
export default function ListingPreview({ form, photoPreview }) {
  const ev = form.kind === "EV charging";
  const price = form.price ? `₹${form.price}${ev ? "/kWh" : "/hr"}` : ev ? "₹—/kWh" : "₹—/hr";
  const charge = ev ? [form.connectors[0], form.power_kw ? `${form.power_kw} kW` : null].filter(Boolean).join(" · ") : form.features.includes("EV socket") ? "EV socket" : "";
  const src = photoPreview || (ev ? EV_FALLBACK : PARKING_FALLBACK);
  return (
    <div className="flex flex-col gap-2">
      <p className="label-mono text-text-muted">Live listing preview</p>
      <article className="card overflow-hidden">
        <div className="relative aspect-[4/3] bg-surface">
          <Image src={src} alt="Listing preview photo" fill sizes="400px" unoptimized={src.startsWith("blob:")} className="object-cover" />
        </div>
        <div className="p-5 flex flex-col gap-3">
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <p className="label-mono text-text-muted truncate">{[form.space_type, form.area].filter(Boolean).join(" · ") || "Type · Neighbourhood"}</p>
              <h3 className="font-display text-title-md truncate">{form.title || "Your space name"}</h3>
            </div>
            <span className="font-mono text-mono-md font-semibold shrink-0">{price}</span>
          </div>
          <div className="pt-3 border-t border-outline flex items-center justify-between">
            {charge ? <Tag icon="bolt">{charge}</Tag> : <Tag tone="plain">Parking only</Tag>}
            <span className="label-mono text-text-muted">0% Commission</span>
          </div>
        </div>
      </article>
    </div>
  );
}
