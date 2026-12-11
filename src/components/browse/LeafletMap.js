"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { isEv, money } from "@/lib/format";

const AHMEDABAD = [23.0225, 72.5714];

function label(s) {
  const ev = isEv(s) ? ((s.connector || [])[0] === "CCS2" ? "CCS2" : "EV") : (s.features || []).includes("EV socket") ? "EV" : "";
  return `₹${money(s.price)}${ev ? ` · ${ev}` : ""}`;
}

function icon(s, on) {
  const cls = on
    ? "bg-lime text-on-lime ring-2 ring-ink"
    : "bg-ink text-white";
  return L.divIcon({
    className: "milo-marker",
    html: `<span class="inline-block -translate-x-1/2 -translate-y-1/2 rounded px-2 py-1 font-mono text-[11px] font-semibold whitespace-nowrap shadow-card ${cls}">${label(s)}</span>`,
    iconSize: [0, 0],
  });
}

/** Real map (OpenStreetMap tiles via Leaflet) with price markers. */
export default function LeafletMap({ spaces, selectedId, onSelect }) {
  const box = useRef(null);
  const map = useRef(null);
  const markers = useRef(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Create the map once
  useEffect(() => {
    map.current = L.map(box.current, { center: AHMEDABAD, zoom: 12, scrollWheelZoom: false, zoomControl: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map.current);
    // Enable wheel zoom only after the user clicks the map (avoids hijacking page scroll)
    map.current.once("click", () => map.current.scrollWheelZoom.enable());
    return () => {
      map.current.remove();
      map.current = null;
      markers.current.clear();
    };
  }, []);

  // Sync markers with the filtered spaces
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    markers.current.forEach((mk) => mk.remove());
    markers.current.clear();
    const pts = [];
    spaces.forEach((s) => {
      const lat = Number(s.lat), lng = Number(s.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      const mk = L.marker([lat, lng], { icon: icon(s, false), title: s.title, keyboard: true })
        .on("click", () => onSelectRef.current?.(s.id))
        .addTo(m);
      markers.current.set(s.id, mk);
      pts.push([lat, lng]);
    });
    if (pts.length > 1) m.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
    else if (pts.length === 1) m.setView(pts[0], 15);
  }, [spaces]);

  // Highlight + pan to the selected space
  useEffect(() => {
    markers.current.forEach((mk, id) => {
      const s = spaces.find((x) => x.id === id);
      if (!s) return;
      const on = id === selectedId;
      mk.setIcon(icon(s, on));
      mk.setZIndexOffset(on ? 1000 : 0);
      if (on) map.current?.panTo(mk.getLatLng(), { animate: true });
    });
  }, [selectedId, spaces]);

  return <div ref={box} className="absolute inset-0 z-0" role="application" aria-label="Map of listed spaces" />;
}
