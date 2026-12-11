"use client";

import { forwardRef, useState } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import Tag from "@/components/ui/Tag";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { isEv, money, unitText } from "@/lib/format";

const DURATIONS = ["1 hour", "2 hours", "3 hours", "4 hours", "Half day", "Full day", "Overnight", "Monthly"];

function defaultArrival() {
  const d = new Date(Date.now() + 2 * 60 * 60 * 1000);
  d.setMinutes(d.getMinutes() < 30 ? 30 : 60, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Sticky "Direct owner contact" card on the space page. */
const EnquiryCard = forwardRef(function EnquiryCard({ space, nameRef }, ref) {
  const { user, addEnquiry } = useApp();
  const toast = useToast();
  const ev = isEv(space) || (space.features || []).includes("EV socket");
  const vehicles = ["Car", "SUV", "Two wheeler", ...(ev ? ["EV — Parking only", "EV — Parking + charging"] : [])];
  const ownerFirst = (space.host || "the owner").split(" ")[0];

  const [form, setForm] = useState({
    name: user?.name || "", phone: user?.phone || "", arrival: defaultArrival(), duration: "2 hours",
    vehicle: ev ? "EV — Parking + charging" : "Car", note: "",
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return setMsg({ text: "Add your name and phone number.", type: "bad" });
    setBusy(true);
    setMsg(null);
    try {
      await addEnquiry({
        space: space.id,
        name: form.name.trim(),
        phone: form.phone.trim(),
        arrival_at: form.arrival ? new Date(form.arrival).toISOString() : undefined,
        duration: form.duration,
        vehicle: form.vehicle,
        note: form.note.trim(),
      });
      setForm((f) => ({ ...f, note: "" }));
      setMsg({ text: `Enquiry sent. ${ownerFirst} will reply directly${user ? " — follow it in My Workspace" : ""}.`, type: "ok" });
      toast("Enquiry sent.");
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form ref={ref} id="contact" onSubmit={submit} noValidate className="rounded-lg border border-ink bg-surface-card p-5 sm:p-6 flex flex-col gap-4 scroll-mt-24">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="label-mono text-text-muted">Direct owner contact</p>
          <p className="mt-1">
            <span className="font-display text-headline-md">₹{money(space.price)}{unitText(space)}</span>
            {space.evRate ? <span className="text-body-sm text-text-muted"> + ₹{money(space.evRate)}/kWh if charging</span> : null}
          </p>
        </div>
        <Tag tone="lime">0% Fee</Tag>
      </div>
      <hr className="border-outline" />

      {!user ? (
        <Field label="Your name">
          <input ref={nameRef} className="input" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
        </Field>
      ) : null}
      <Field label="Arrival & duration">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          <input ref={user ? nameRef : undefined} type="datetime-local" className="input sm:col-span-3" value={form.arrival} onChange={set("arrival")} aria-label="Arrival time" />
          <select className="input sm:col-span-2" value={form.duration} onChange={set("duration")} aria-label="Duration">
            {DURATIONS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
      </Field>
      <Field label="Vehicle & need">
        <select className="input" value={form.vehicle} onChange={set("vehicle")}>
          {vehicles.map((v) => <option key={v}>{v}</option>)}
        </select>
      </Field>
      <Field label="Your phone or WhatsApp">
        <input className="input" type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98XXX XXXXX" autoComplete="tel" />
      </Field>
      <Field label={`Note to ${ownerFirst}`}>
        <textarea className="input min-h-[84px]" value={form.note} maxLength={500} onChange={set("note")} placeholder={`Optional message (e.g. arriving in a dark grey ${ev ? "Nexon EV" : "Creta"})`} />
      </Field>
      <Button type="submit" size="lg" icon="send" wide disabled={busy}>{busy ? "Sending…" : "Send Direct Enquiry"}</Button>
      <FormMessage message={msg} />
      <p className="text-body-sm text-text-muted text-center">No commission · Pay the owner directly when you park</p>
    </form>
  );
});

export default EnquiryCard;
