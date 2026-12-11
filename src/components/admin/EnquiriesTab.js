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
import { arrivalText, whenText } from "@/lib/format";

const STATUSES = ["New", "Owner replied", "Confirmed", "Contacted", "Connected", "Closed"];

export default function EnquiriesTab() {
  const [status, setStatus] = useState("");
  const { data, loading, reload } = useAdminData(() => admin.enquiries({ status }), [status]);
  const act = useAction(reload);
  return (
    <>
      <AdminToolbar statuses={STATUSES} status={status} onStatus={setStatus} />
      {loading && !data ? <Spinner /> : null}
      {data && !data.length ? <EmptyState icon="forum" title="No enquiries." text="New enquiries from drivers appear here." /> : null}
      {data?.map((e) => (
        <AdminRow
          key={e.id}
          aside={
            <>
              <StatusBadge status={e.status} />
              <span className="font-mono text-[11px] text-text-muted">{whenText(e.createdAt)}</span>
              <select aria-label="Change status" value={e.status} onChange={(ev) => act(() => admin.setEnquiry(e.id, { status: ev.target.value }), `Marked as ${ev.target.value}.`)} className="input w-auto py-1.5 text-body-sm">
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <Button variant="outline" size="sm" href={`/space/${e.spaceId}`}>Space</Button>
            </>
          }
        >
          <h3 className="font-display text-title-md">{e.spaceTitle}</h3>
          <p className="text-body-sm text-text-muted">{[e.arrivalAt && arrivalText(e.arrivalAt), e.duration, e.vehicle].filter(Boolean).join(" · ") || "No time given"}</p>
          <p className="text-body-md">{e.note || "No note added."}</p>
          <div className="border-l-4 border-lime pl-3 flex flex-col gap-1 mt-1">
            <Contact label="Driver">{e.buyerName} · <a href={`tel:${e.buyerPhone}`} className="underline">{e.buyerPhone}</a>{e.buyerEmail ? ` · ${e.buyerEmail}` : ""}</Contact>
            <Contact label="Owner">{e.sellerName} · {e.sellerPhone ? <a href={`tel:${e.sellerPhone}`} className="underline">{e.sellerPhone}</a> : "no phone"}{e.sellerEmail ? ` · ${e.sellerEmail}` : ""}</Contact>
          </div>
        </AdminRow>
      ))}
    </>
  );
}
