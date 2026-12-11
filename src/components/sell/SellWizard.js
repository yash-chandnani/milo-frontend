"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import CheckGrid from "@/components/ui/CheckGrid";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import Icon from "@/components/ui/Icon";
import ListingPreview from "./ListingPreview";
import StepBar from "./StepBar";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { AREAS } from "@/lib/browse";

export const MAX_IMAGE_MB = 4;
const STEPS = ["Space & Location", "EV & Access", "Pricing & Hours"];
const SPACE_TYPES = ["Covered stilt", "Basement", "Private driveway", "Open lot", "Open courtyard", "Corporate plaza", "Residential garage", "Charging bay"];
const FEATURES = ["Covered", "Open air", "Basement", "24/7 access", "CCTV", "Security guard", "EV socket", "Lift access", "Lighting", "Gated"];
const CONNECTORS = ["CCS2", "Type 2", "CHAdeMO", "15A socket"];
const SECURITY = ["", "CCTV", "Guard", "CCTV + Guard", "Gated society"];

const EMPTY = {
  kind: "Parking", title: "", area: "", space_type: "Covered stilt", address: "", landmark: "",
  connectors: [], power_kw: "", ev_rate: "", features: [], bay_height: "", security: "",
  price: "", spots: "1", hours: "", description: "", contact_name: "", contact_phone: "",
};

export default function SellWizard() {
  const { user, requireVerified, addSubmission } = useApp();
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ...EMPTY });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const fileRef = useRef(null);
  const ev = form.kind === "EV charging";

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, contact_name: f.contact_name || user.name, contact_phone: f.contact_phone || user.phone || "" }));
  }, [user]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setVal = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const pickFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
      e.target.value = "";
      return setMsg({ text: "Use a JPG, PNG or WebP photo.", type: "bad" });
    }
    // Checked here so a too-large photo is never uploaded
    if (f.size > MAX_IMAGE_MB * 1024 * 1024) {
      e.target.value = "";
      return setMsg({ text: `Image must be ${MAX_IMAGE_MB} MB or smaller (yours is ${(f.size / 1024 / 1024).toFixed(1)} MB).`, type: "bad" });
    }
    setMsg(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const checkStep = (i) => {
    if (i === 0) {
      if (form.title.trim().length < 3) return "Add a name for the space.";
      if (form.area.trim().length < 2) return "Add the neighbourhood.";
      if (form.address.trim().length < 5) return "Add the full address.";
    }
    if (i === 1 && ev && !form.connectors.length) return "Pick at least one connector.";
    if (i === 2) {
      if (!(Number(form.price) >= 1)) return "Set your price.";
      if (!(Number(form.spots) >= 1)) return "How many spots or bays?";
      if (form.contact_name.trim().length < 2) return "Add your name.";
      if (!/^(\+?91|0)?[6-9]\d{9}$/.test(form.contact_phone.replace(/[\s()-]/g, ""))) return "Enter a valid 10-digit Indian mobile number.";
    }
    return null;
  };

  const next = () => {
    const problem = checkStep(step);
    if (problem) return setMsg({ text: problem, type: "bad" });
    setMsg(null);
    if (step === 0 && !requireVerified("Sign in to list your space.")) return;
    setStep((s) => Math.min(2, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    if (step < 2) return next();
    const problem = checkStep(2);
    if (problem) return setMsg({ text: problem, type: "bad" });
    if (!requireVerified("Sign in to list your space.")) return;

    const record = {
      title: form.title.trim(), kind: form.kind, space_type: form.space_type, area: form.area.trim(),
      address: form.address.trim(), landmark: form.landmark.trim(),
      price: Math.round(Number(form.price) * 100), unit: ev ? "kWh" : "hour",
      spots: Number(form.spots), hours: form.hours.trim(), features: form.features,
      bay_height: form.bay_height.trim(), security: form.security, description: form.description.trim(),
      contact_name: form.contact_name.trim(), contact_phone: form.contact_phone.trim(),
    };
    if (ev) {
      record.connector = form.connectors;
      if (Number(form.power_kw)) record.power_kw = Number(form.power_kw);
    } else if (form.features.includes("EV socket") && Number(form.ev_rate)) {
      record.ev_rate = Math.round(Number(form.ev_rate) * 100);
    }

    setBusy(true);
    setMsg(null);
    try {
      await addSubmission(record, file);
      toast("Listing submitted for review.");
      setMsg({ text: "Submitted! We review new listings before they appear in search. Follow it in My Workspace.", type: "ok" });
      setForm({ ...EMPTY, contact_name: user?.name || "", contact_phone: user?.phone || "" });
      setFile(null);
      setPreview("");
      if (fileRef.current) fileRef.current.value = "";
      setStep(0);
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 flex flex-col gap-6">
        <StepBar steps={STEPS} current={step} onJump={(i) => i < step && setStep(i)} />

        <form onSubmit={submit} noValidate className="card rounded-lg p-5 sm:p-7 flex flex-col gap-5">
          {step === 0 ? (
            <>
              <h2 className="font-display text-headline-md">Where is your space located?</h2>
              <div className="grid grid-cols-2 gap-2 rounded border border-outline p-1 bg-surface">
                {[["Parking", "local_parking", "Parking bay"], ["EV charging", "ev_station", "EV charge point"]].map(([k, icon, l]) => (
                  <button key={k} type="button" aria-pressed={form.kind === k} onClick={() => setForm((f) => ({ ...f, kind: k, space_type: k === "EV charging" ? "Charging bay" : "Covered stilt" }))}
                    className={`inline-flex items-center justify-center gap-2 rounded py-2.5 text-label-lg ${form.kind === k ? "bg-ink text-white" : "text-ink"}`}>
                    <Icon name={icon} className="text-[20px]" /> {l}
                  </button>
                ))}
              </div>
              <Field label="Listing title">
                <input className="input" value={form.title} maxLength={80} onChange={set("title")} placeholder="Sindhu Bhavan Annex Bay" />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Neighbourhood">
                  <input className="input" list="areas" value={form.area} maxLength={60} onChange={set("area")} placeholder="Bodakdev" />
                  <datalist id="areas">{AREAS.map((a) => <option key={a} value={a} />)}</datalist>
                </Field>
                <Field label={ev ? "Charger location" : "Parking type"}>
                  <select className="input" value={form.space_type} onChange={set("space_type")}>
                    {SPACE_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Full address">
                <input className="input" value={form.address} maxLength={200} onChange={set("address")} placeholder="Society / building, street, Ahmedabad" />
              </Field>
              <Field label="Landmark / gate instructions">
                <input className="input" value={form.landmark} maxLength={200} onChange={set("landmark")} placeholder="e.g. Opposite Taj Skyline, Gate 2" />
              </Field>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <h2 className="font-display text-headline-md">{ev ? "Charger and access" : "Access and EV"}</h2>
              {ev ? (
                <>
                  <Field label="Connectors">
                    <CheckGrid options={CONNECTORS} values={form.connectors} onChange={setVal("connectors")} />
                  </Field>
                  <Field label="Power (kW)">
                    <input className="input" type="number" min="1" step="0.1" value={form.power_kw} onChange={set("power_kw")} placeholder="7.4" />
                  </Field>
                </>
              ) : null}
              <Field label="Features">
                <CheckGrid options={FEATURES} values={form.features} onChange={setVal("features")} />
              </Field>
              {!ev && form.features.includes("EV socket") ? (
                <Field label="EV charging rate (₹ per kWh, optional)">
                  <input className="input" type="number" min="1" step="1" value={form.ev_rate} onChange={set("ev_rate")} placeholder="18" />
                </Field>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Bay height (optional)">
                  <input className="input" value={form.bay_height} maxLength={20} onChange={set("bay_height")} placeholder="2.4 m max" />
                </Field>
                <Field label="Security">
                  <select className="input" value={form.security} onChange={set("security")}>
                    {SECURITY.map((s) => <option key={s} value={s}>{s || "None"}</option>)}
                  </select>
                </Field>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h2 className="font-display text-headline-md">Pricing and hours</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Field label={ev ? "Price per kWh (₹)" : "Price per hour (₹)"}>
                  <input className="input" type="number" min="1" step="1" value={form.price} onChange={set("price")} placeholder={ev ? "18" : "40"} />
                </Field>
                <Field label={ev ? "Charging bays" : "Spots"}>
                  <input className="input" type="number" min="1" step="1" value={form.spots} onChange={set("spots")} />
                </Field>
                <Field label="Hours">
                  <input className="input" value={form.hours} maxLength={60} onChange={set("hours")} placeholder="8 AM – 9 PM or 24/7" />
                </Field>
              </div>
              <Field label="What drivers should know">
                <textarea className="input min-h-[96px]" value={form.description} maxLength={1000} onChange={set("description")} placeholder="Entry, turning space, anything useful" />
              </Field>
              <Field label={`Photo (JPG, PNG or WebP · max ${MAX_IMAGE_MB} MB)`}>
                <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pickFile}
                  className="block w-full text-body-sm file:mr-3 file:rounded file:border-0 file:bg-ink file:text-white file:px-4 file:py-2.5 file:text-label-lg hover:file:bg-ink-muted" />
              </Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Your name">
                  <input className="input" value={form.contact_name} maxLength={50} onChange={set("contact_name")} autoComplete="name" />
                </Field>
                <Field label="Phone number">
                  <input className="input" type="tel" value={form.contact_phone} onChange={set("contact_phone")} placeholder="+91 98765 43210" autoComplete="tel" />
                </Field>
              </div>
              <p className="text-body-sm text-text-muted inline-flex items-center gap-1.5">
                <Icon name="lock" className="text-[16px]" /> Your phone stays private. Drivers reach you through Milo.
              </p>
            </>
          ) : null}

          <FormMessage message={msg} />
          <div className="flex items-center justify-between gap-3 pt-1">
            {step > 0 ? <Button variant="ghost" icon="arrow_back" onClick={() => setStep((s) => s - 1)}>Back</Button> : <span />}
            {step < 2 ? (
              <Button type="button" iconRight="arrow_forward" onClick={next}>Continue to {STEPS[step + 1]}</Button>
            ) : (
              <Button type="submit" icon="publish" disabled={busy}>{busy ? "Submitting…" : "Submit listing"}</Button>
            )}
          </div>
        </form>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-20 hidden md:block">
        <ListingPreview form={form} photoPreview={preview} />
      </div>
    </div>
  );
}
