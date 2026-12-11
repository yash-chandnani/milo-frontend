"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import AiResultCard from "./AiResultCard";
import { askAssistant } from "@/services/api";

const SUGGESTIONS = ["Covered parking near me", "Fast EV charger with CCS2", "Parking in Bodakdev under ₹60"];
const NEAR = /\b(near|nearby|around|close to me|closest|nearest)\b/i;

function getLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => resolve(null),
      { timeout: 8000, maximumAge: 5 * 60 * 1000 }
    );
  });
}

/** Floating "Milo Assistant". Results always come from real listings. */
export default function AiAssistant() {
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [location, setLocation] = useState(null);
  const [items, setItems] = useState([{ role: "ai", text: "Hi! Tell me what you need, like “covered parking near me under ₹80” or “fast EV charger in Prahladnagar”." }]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 60); }, [open]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [items, busy]);

  // Hide on pages where the bottom of the screen is busy
  if (["/messages", "/admin"].some((p) => pathname.startsWith(p))) return null;
  const raised = pathname.startsWith("/space/");

  const ask = async (message) => {
    const q = message.trim();
    if (!q || busy) return;
    setText("");
    setItems((rows) => [...rows, { role: "user", text: q }]);
    setBusy(true);
    try {
      let loc = location;
      if (!loc && NEAR.test(q)) {
        loc = await getLocation();
        if (loc) setLocation(loc);
      }
      const res = await askAssistant({ message: q, ...(loc || {}) });
      const note = res.needsLocation ? " Allow location access to sort by distance." : "";
      setItems((rows) => [...rows, { role: "ai", text: res.reply + note, results: res.results }]);
    } catch (err) {
      setItems((rows) => [...rows, { role: "ai", text: err.message }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="milo-assistant"
        onClick={() => setOpen((o) => !o)}
        className={`fixed z-50 inline-flex items-center gap-2 rounded-full bg-lime text-on-lime border border-ink px-4 py-3 shadow-card hover:bg-lime-dark transition-colors duration-state ${
          raised ? "right-4 bottom-[140px] lg:left-6 lg:right-auto lg:bottom-6" : "right-4 lg:right-6 bottom-20 lg:bottom-6"
        }`}
      >
        <Icon name={open ? "close" : "smart_toy"} className="text-[20px]" />
        <span className="text-label-lg hidden sm:inline">{open ? "Close" : "Milo Assistant"}</span>
      </button>

      {open ? (
        <div
          id="milo-assistant"
          role="dialog"
          aria-label="Milo assistant"
          className={`fixed z-50 w-[min(400px,calc(100vw-24px))] h-[min(560px,calc(100dvh-200px))] rounded-lg border border-ink bg-surface-card shadow-card flex flex-col overflow-hidden animate-fade-up ${
            raised ? "right-3 bottom-[200px] lg:left-6 lg:right-auto lg:bottom-24" : "right-3 lg:right-6 bottom-36 lg:bottom-24"
          }`}
        >
          <div className="bg-ink text-white px-4 py-3 flex items-center gap-3">
            <span className="w-8 h-8 rounded bg-lime text-on-lime grid place-items-center"><Icon name="smart_toy" className="text-[18px]" /></span>
            <div>
              <p className="font-display text-title-md leading-tight">Milo Assistant</p>
              <p className="label-mono text-lime">Finds real listed spaces</p>
            </div>
          </div>
          <div ref={listRef} aria-live="polite" className="flex-1 overflow-y-auto bg-surface p-3 flex flex-col gap-3">
            {items.map((m, i) => (
              <div key={i} className={`max-w-[92%] flex flex-col gap-2 ${m.role === "user" ? "self-end" : "self-start"}`}>
                <p className={`rounded-md px-3 py-2 text-body-sm ${m.role === "user" ? "bg-lime text-on-lime" : "bg-surface-card border border-outline"}`}>{m.text}</p>
                {m.results?.length ? m.results.map((s) => <AiResultCard key={s.id} space={s} onOpen={() => setOpen(false)} />) : null}
              </div>
            ))}
            {busy ? <p className="label-mono text-text-muted">Searching…</p> : null}
          </div>
          {items.length === 1 ? (
            <div className="flex flex-wrap gap-1.5 px-3 pt-2 border-t border-outline">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)} className="rounded border border-outline px-2.5 py-1.5 text-[12px] hover:border-ink">{s}</button>
              ))}
            </div>
          ) : null}
          <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex gap-2 p-3">
            <input ref={inputRef} value={text} maxLength={300} onChange={(e) => setText(e.target.value)} placeholder="Find parking near me…" aria-label="Ask Milo" className="input py-2.5" />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Ask" className="w-11 h-11 shrink-0 rounded bg-ink text-lime grid place-items-center disabled:opacity-50">
              <Icon name="arrow_upward" className="text-[20px]" />
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
