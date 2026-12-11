"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import StatusBadge from "@/components/ui/StatusBadge";
import AdminRow, { Contact } from "./AdminRow";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { money, whenText } from "@/lib/format";

function SubmissionRow({ s, act }) {
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [note, setNote] = useState("");
  const [verified, setVerified] = useState(true);
  const open = s.status !== "Approved";
  const ev = s.kind === "EV charging";
  return (
    <AdminRow
      aside={
        <>
          <StatusBadge status={s.status} />
          <span className="font-mono text-[11px] text-text-muted">{whenText(s.createdAt)}</span>
          {s.space_id ? <Button variant="outline" size="sm" href={`/space/${s.space_id}`}>Open space</Button> : null}
        </>
      }
    >
      <h3 className="font-display text-title-md">{s.title}</h3>
      <p className="text-body-sm text-text-muted">
        {[s.space_type || s.kind, s.area, s.address, `${s.spots} ${ev ? "bays" : "spots"}`, `₹${money(s.price)}${ev ? "/kWh" : "/hr"}`, s.hours].filter(Boolean).join(" · ")}
      </p>
      {s.landmark ? <p className="text-body-sm">Landmark: {s.landmark}</p> : null}
      {s.description ? <p className="text-body-sm">{s.description}</p> : null}
      <p className="text-body-sm text-text-muted">
        {[...(s.features || []), ...(s.connector || []), s.power, s.bay_height && `Height ${s.bay_height}`, s.security, s.ev_rate && `EV ₹${money(s.ev_rate)}/kWh`].filter(Boolean).join(" · ")}
      </p>
      <Contact label="Seller">{s.contact_name} · <a href={`tel:${s.contact_phone}`} className="underline">{s.contact_phone}</a>{s.userEmail ? ` · ${s.userEmail}` : ""}</Contact>
      {s.photo ? <a href={s.photo} target="_blank" rel="noopener noreferrer" className="text-body-sm underline w-fit">View photo</a> : null}
      {s.admin_note ? <p className="text-body-sm border-l-2 border-lime pl-3">Note sent: {s.admin_note}</p> : null}

      {open ? (
        <div className="mt-3 pt-3 border-t border-outline flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <input aria-label="Latitude" placeholder="Lat (23.03)" value={lat} onChange={(e) => setLat(e.target.value)} className="input w-32 py-2" />
            <input aria-label="Longitude" placeholder="Lng (72.55)" value={lng} onChange={(e) => setLng(e.target.value)} className="input w-32 py-2" />
            <label className="inline-flex items-center gap-2 text-body-sm">
              <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} className="rounded border-outline text-ink focus:ring-lime" /> Verified bay
            </label>
            <Button size="sm" icon="check" onClick={() => act(() => admin.approve(s.id, { lat: lat ? Number(lat) : undefined, lng: lng ? Number(lng) : undefined, verified }), "Approved. The space is live.")}>
              Approve
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input aria-label="Note to seller" placeholder="Note to seller" value={note} onChange={(e) => setNote(e.target.value)} className="input py-2 flex-1 min-w-[200px]" />
            <Button variant="outline" size="sm" onClick={() => act(() => admin.setSubmission(s.id, { status: "Needs changes", admin_note: note }), "Sent back for changes.")}>Needs changes</Button>
            <Button variant="danger" size="sm" onClick={() => act(() => admin.setSubmission(s.id, { status: "Rejected", admin_note: note }), "Listing rejected.")}>Reject</Button>
          </div>
        </div>
      ) : null}
    </AdminRow>
  );
}

export default function SubmissionsTab() {
  const [status, setStatus] = useState("In review");
  const { data, loading, reload } = useAdminData(() => admin.submissions({ status }), [status]);
  const act = useAction(reload);
  return (
    <>
      <AdminToolbar statuses={["In review", "Needs changes", "Approved", "Rejected"]} status={status} onStatus={setStatus}
        help="Leave latitude and longitude empty to place the space in central Ahmedabad on the map." />
      {loading && !data ? <Spinner /> : null}
      {data && !data.length ? <EmptyState icon="inbox" title="Nothing here." text="No listing requests with this status." /> : null}
      {data?.map((s) => <SubmissionRow key={s.id} s={s} act={act} />)}
    </>
  );
}
