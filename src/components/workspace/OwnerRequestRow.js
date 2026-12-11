"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import StatusBadge from "@/components/ui/StatusBadge";
import { useToast } from "@/context/ToastContext";
import { owner } from "@/services/api";
import { arrivalText, timeText } from "@/lib/format";

/** An enquiry on one of my spaces (owner side). */
export default function OwnerRequestRow({ e, onChange }) {
  const toast = useToast();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const act = async (fn, done) => {
    setBusy(true);
    try {
      await fn();
      if (done) toast(done);
      onChange?.();
    } catch (err) {
      toast(err.message);
    } finally {
      setBusy(false);
    }
  };

  const chat = () =>
    act(async () => {
      const { conversationId } = await owner.chat(e.id);
      router.push(`/messages?c=${conversationId}`);
    });

  return (
    <article className="card p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <StatusBadge status={e.status} />
          <span className="font-mono text-[11px] text-text-muted uppercase">Received {timeText(e.createdAt)}</span>
        </div>
        <span className="label-mono text-text-muted">{e.spaceTitle}</span>
      </div>
      <div>
        <h3 className="font-display text-title-md">{e.name}</h3>
        <p className="text-body-sm text-text-muted">
          {[e.arrivalAt ? arrivalText(e.arrivalAt) : null, e.duration, e.vehicle].filter(Boolean).join(" · ") || "No time given"}
        </p>
        {e.note ? <p className="text-body-md mt-2 border-l-2 border-lime pl-3">{e.note}</p> : null}
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        {e.canChat ? (
          <Button size="sm" icon="chat" onClick={chat} disabled={busy}>Reply in chat</Button>
        ) : (
          <span className="text-body-sm text-text-muted inline-flex items-center gap-1">
            <Icon name="support_agent" className="text-[18px]" /> Sent without an account. Milo will connect you.
          </span>
        )}
        {e.status !== "Confirmed" && e.status !== "Closed" ? (
          <Button variant="outline" size="sm" icon="check" disabled={busy} onClick={() => act(() => owner.setStatus(e.id, "Confirmed"), "Marked as confirmed.")}>Confirm</Button>
        ) : null}
        {e.status !== "Closed" ? (
          <Button variant="ghost" size="sm" disabled={busy} onClick={() => act(() => owner.setStatus(e.id, "Closed"), "Request closed.")}>Close</Button>
        ) : null}
      </div>
    </article>
  );
}
