"use client";

import { useEffect, useMemo, useState } from "react";
import Logo from "@/components/layout/Logo";
import Icon from "@/components/ui/Icon";
import { useApp } from "@/context/AppContext";
import { isEv, money } from "@/lib/format";

const FALLBACK = [
  { area: "Bodakdev", name: "Sindhu Bhavan Fast Bay", meta: "22 kW Type 2 · ₹16/kWh", badge: "Open now", ev: true },
  { area: "SG Highway", name: "SG Highway Corporate Plaza", meta: "Covered bay · ₹40/hr", badge: "3 bays left", ev: false },
  { area: "Prahladnagar", name: "Prahladnagar Garden Hub", meta: "60 kW CCS2 · ₹18/kWh", badge: "Fast charge", ev: true },
  { area: "Vastrapur", name: "Vastrapur Lake Driveway", meta: "Residential EV · ₹30/hr", badge: "Verified host", ev: true },
];

/** One spotlight per neighbourhood, built from real listings when available. */
function useZones(spaces) {
  return useMemo(() => {
    const seen = new Set();
    const zones = [];
    for (const s of spaces) {
      if (seen.has(s.area) || zones.length >= 4) continue;
      seen.add(s.area);
      const ev = isEv(s);
      zones.push({
        area: s.area,
        name: s.title,
        meta: ev ? `${[s.power, (s.connector || [])[0]].filter(Boolean).join(" ")} · ₹${money(s.price)}/kWh` : `${s.spaceType || "Parking"} · ₹${money(s.price)}/hr`,
        badge: s.free > 0 ? `${s.free} ${ev ? "bays" : "spots"} free` : "Full now",
        ev,
      });
    }
    return zones.length >= 2 ? zones : FALLBACK;
  }, [spaces]);
}

/** Left dark panel on the auth pages: brand, live network card, trust row. */
export default function AuthBrandPanel() {
  const { spaces } = useApp();
  const zones = useZones(spaces);
  const [active, setActive] = useState(0);
  const z = zones[active % zones.length];
  const bays = spaces.reduce((n, s) => n + (Number(s.free) || 0), 0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % zones.length), 4000);
    return () => clearInterval(t);
  }, [zones.length]);

  return (
    <aside className="lg:w-[48%] bg-ink text-white relative overflow-hidden flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-ink-muted">
      <div className="absolute inset-0 auth-grid-bg pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <Logo className="h-9" />
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink-soft border border-ink-muted">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-lime" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
          </span>
          <span className="label-mono text-lime">Ahmedabad live{bays ? ` · ${bays} bays` : ""}</span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <span className="label-mono text-lime">Zero-commission mobility network</span>
          <h2 className="font-display text-headline-sm lg:text-[42px] lg:leading-[48px] lg:tracking-[-0.9px] font-bold">
            Park smarter.<br />Plug in anywhere.
          </h2>
          <p className="text-body-md text-text-soft max-w-md hidden sm:block">
            Connect directly with verified driveway hosts and Type 2 / CCS2 EV chargers across SG Highway, Bodakdev and Prahladnagar.
          </p>
        </div>

        {/* Live network card (hidden on phones to keep the form close) */}
        <div className="hidden md:flex animate-float-card bg-ink-soft border border-ink-muted rounded-lg p-5 flex-col gap-4 max-w-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded bg-lime text-on-lime grid place-items-center shrink-0">
                <Icon name={z.ev ? "electric_bolt" : "local_parking"} className="text-[18px]" />
              </span>
              <div key={z.name} className="min-w-0 animate-panel-enter">
                <p className="font-display text-[15px] font-semibold leading-tight truncate">{z.name}</p>
                <p className="label-mono text-text-soft truncate">{z.meta}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-ink border border-lime/40 label-mono text-lime whitespace-nowrap">{z.badge}</span>
          </div>

          <div className="relative h-14 w-full bg-ink rounded border border-ink-muted overflow-hidden px-3 flex items-center justify-between">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 360 56" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 16 28 Q 90 10, 180 28 T 344 28" stroke="#292929" strokeWidth="2" />
              <path d="M 16 28 Q 90 10, 180 28 T 344 28" stroke="#B7F500" strokeWidth="2" className="animate-dash-flow" />
            </svg>
            <span className="relative z-10 flex items-center gap-2 bg-ink pr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-lime" />
              <span className="label-mono">You</span>
            </span>
            <span className="relative z-10 px-2.5 py-0.5 rounded bg-ink-muted font-mono text-label-sm text-lime">{z.area}</span>
            <span className="relative z-10 flex items-center gap-2 bg-ink pl-2">
              <span className="label-mono text-lime">Bay</span>
              <span className="w-2.5 h-2.5 rounded-full border-2 border-lime bg-ink" />
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="h-1.5 w-full rounded-full bg-ink-muted overflow-hidden">
              <div className="h-full w-1/2 rounded-full bg-lime animate-charge-sweep" />
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Featured Ahmedabad zones">
              {zones.map((zone, i) => (
                <button
                  key={zone.area}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active % zones.length}
                  className={`px-2.5 py-1 rounded label-mono transition-colors duration-state ${
                    i === active % zones.length ? "bg-lime text-on-lime" : "bg-ink text-text-soft border border-ink-muted hover:text-white"
                  }`}
                >
                  {zone.area}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 hidden lg:flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-ink-muted">
        <span className="label-mono text-text-soft">© 2026 Milo · Ahmedabad</span>
        <span className="label-mono text-text-soft">No commission · Direct host contact</span>
      </div>
    </aside>
  );
}
