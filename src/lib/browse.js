import { isCovered, isEv, ratingFor } from "./format";

export const AREAS = ["Bodakdev", "Satellite", "Prahladnagar", "Vastrapur", "SG Highway", "Navrangpura", "Sabarmati", "Ellisbridge"];

/** Settings for the two browse modes. */
export function modeConfig(mode) {
  const ev = mode === "ev";
  return {
    ev,
    title: ev ? "EV charging in Ahmedabad" : "Parking in Ahmedabad",
    quick: ev
      ? [
          { key: "fast", label: "DC fast", icon: "bolt" },
          { key: "ccs2", label: "CCS2", icon: "ev_station" },
          { key: "available", label: "Available now", icon: "check_circle" },
        ]
      : [
          { key: "covered", label: "Covered", icon: "roofing" },
          { key: "evready", label: "EV Ready", icon: "bolt" },
          { key: "under50", label: "Under ₹50/hr", icon: "currency_rupee" },
        ],
    sorts: [
      { key: "recommended", label: "Recommended" },
      { key: "price-asc", label: "Price: low to high" },
      { key: "price-desc", label: "Price: high to low" },
      { key: "rating", label: "Top rated" },
      ...(ev ? [{ key: "fastest", label: "Fastest charging" }] : []),
    ],
    mapLabel: "West Ahmedabad · Live map",
  };
}

function matchesQuick(space, quick) {
  return quick.every((q) => {
    if (q === "covered") return isCovered(space);
    if (q === "evready") return isEv(space) || (space.features || []).includes("EV socket");
    if (q === "under50") return Number(space.price) <= 5000;
    if (q === "fast") return Number(space.power_kw) >= 50;
    if (q === "ccs2") return (space.connector || []).includes("CCS2");
    if (q === "available") return Number(space.free) > 0;
    return true;
  });
}

export function filterSpaces({ spaces, reviews, mode, where = "", area = "", quick = [], sort = "recommended", vehicle = "any" }) {
  const ev = mode === "ev";
  const q = where.trim().toLowerCase().replace(/,?\s*ahmedabad$/, "");
  const rows = spaces.filter((s) => {
    if (ev ? !isEv(s) : isEv(s) && vehicle !== "ev") return false;
    if (vehicle === "ev" && !ev && !(isEv(s) || (s.features || []).includes("EV socket"))) return false;
    if (area && !`${s.area} ${s.address}`.toLowerCase().includes(area.toLowerCase())) return false;
    if (q && !`${s.title} ${s.area} ${s.address}`.toLowerCase().includes(q)) return false;
    return matchesQuick(s, quick);
  });
  if (sort === "price-asc") rows.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") rows.sort((a, b) => b.price - a.price);
  else if (sort === "rating") rows.sort((a, b) => ratingFor(reviews, b.id).avg - ratingFor(reviews, a.id).avg);
  else if (sort === "fastest") rows.sort((a, b) => (Number(b.power_kw) || 0) - (Number(a.power_kw) || 0));
  else rows.sort((a, b) => Number(b.verified) - Number(a.verified) || b.free - a.free);
  return rows;
}

/** Projects lat/lng onto the drawn map (percent). */
export function project(space) {
  const x = ((Number(space.lng) - 72.495) / 0.11) * 100;
  const y = ((23.07 - Number(space.lat)) / 0.08) * 100;
  return { x: Math.max(6, Math.min(94, x)), y: Math.max(8, Math.min(92, y)) };
}
