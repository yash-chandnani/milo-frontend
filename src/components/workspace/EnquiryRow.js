import Link from "next/link";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import SpaceImage from "@/components/space/SpaceImage";
import { arrivalText, money, timeText } from "@/lib/format";

/** A driver's own enquiry. */
export default function EnquiryRow({ e }) {
  const space = { photo: e.spacePhoto, kind: e.spaceKind, title: e.spaceTitle, area: e.spaceArea };
  const charge = [(e.connector || [])[0], e.power].filter(Boolean).join(" ");
  return (
    <article className="card p-4 flex gap-4 items-start sm:items-center">
      <Link href={`/space/${e.space}`} className="relative w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden border border-outline shrink-0">
        <SpaceImage space={space} sizes="80px" />
      </Link>
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={e.status} />
          <span className="font-mono text-[11px] text-text-muted uppercase">
            {e.arrivalAt ? `${arrivalText(e.arrivalAt)}${e.duration ? ` · ${e.duration}` : ""}` : `Sent ${timeText(e.createdAt)}`}
          </span>
        </div>
        <h3 className="font-display text-title-md truncate">{e.spaceTitle}</h3>
        <p className="text-body-sm text-text-muted truncate">
          {[e.spaceArea, charge, e.vehicle, `Owner: ${e.ownerName} (₹${money(e.price)}${e.unit === "kWh" ? "/kWh" : "/hr"})`].filter(Boolean).join(" · ")}
        </p>
      </div>
      <Button variant="outline" size="sm" href={`/space/${e.space}`} className="hidden sm:inline-flex">View Bay</Button>
    </article>
  );
}
