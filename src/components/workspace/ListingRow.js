import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import { money, whenText } from "@/lib/format";

/** One of my listing requests. */
export default function ListingRow({ s }) {
  const ev = s.kind === "EV charging";
  return (
    <article className="card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
      <div className="min-w-0 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <StatusBadge status={s.status} />
          <span className="font-mono text-[11px] text-text-muted uppercase">Submitted {whenText(s.createdAt)}</span>
        </div>
        <h3 className="font-display text-title-md">{s.title}</h3>
        <p className="text-body-sm text-text-muted">
          {[s.spaceType || s.kind, s.area, `${s.spots} ${ev ? "bays" : "spots"}`, `₹${money(s.price)}${ev ? "/kWh" : "/hr"}`].join(" · ")}
        </p>
        {s.adminNote ? <p className="text-body-sm border-l-2 border-lime pl-3 mt-1">Note from Milo: {s.adminNote}</p> : null}
      </div>
      {s.spaceId ? <Button variant="outline" size="sm" href={`/space/${s.spaceId}`}>View live</Button> : null}
    </article>
  );
}
