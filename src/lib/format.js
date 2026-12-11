export const PARKING_FALLBACK = "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=900&q=80";
export const EV_FALLBACK = "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&q=80";

export const isEv = (space) => space?.kind === "EV charging";

/** Prices are stored in paise. */
export function money(paise) {
  const n = Number(paise || 0) / 100;
  return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export const unitText = (space) => (space.unit === "kWh" ? "/kWh" : "/hr");
export const priceText = (space) => `₹${money(space.price)}${unitText(space)}`;
export const spotWord = (space, n = 2) => (isEv(space) ? (n === 1 ? "bay" : "bays") : n === 1 ? "spot" : "spots");
export const freeText = (space) => `${space.free} ${spotWord(space, space.free)} free now`;

/** "Covered stilt · Bodakdev" */
export const spaceKicker = (space) => [space.spaceType || (isEv(space) ? "EV charging" : "Parking"), space.area].join(" · ");

/** "Type 2 · 7.4 kW" for EV spaces, null for plain parking. */
export function chargeTag(space) {
  const conn = (space.connector || [])[0];
  if (!conn && !space.power) return (space.features || []).includes("EV socket") ? "EV socket" : null;
  return [conn, space.power].filter(Boolean).join(" · ");
}

export const isCovered = (space) => (space.features || []).some((f) => f === "Covered" || f === "Basement");

export function photoUrl(value, kind) {
  if (value) return value;
  return kind === "EV charging" ? EV_FALLBACK : PARKING_FALLBACK;
}

/** Images served by the local backend in development skip Next image optimisation. */
export const isLocalImage = (src) => typeof src === "string" && src.startsWith("http://");

export function whenText(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function timeText(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  const today = new Date().toDateString() === d.toDateString();
  return today
    ? d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
    : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

/** "Today · 2:30 PM", "Tomorrow · 10:00 AM", "5 Jan · 9:00 AM" */
export function arrivalText(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  const day = new Date(d); day.setHours(0, 0, 0, 0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const diff = Math.round((day - today) / 86400000);
  const date = diff === 0 ? "Today" : diff === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  return `${date} · ${d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`;
}

export function replyText(minutes) {
  if (!minutes) return "Replies directly";
  if (minutes < 60) return `Usually replies within ${minutes} min${minutes === 1 ? "" : "s"}`;
  const h = Math.round(minutes / 60);
  return `Usually replies within ${h} hour${h === 1 ? "" : "s"}`;
}

export const reviewsFor = (reviews, id) => reviews.filter((r) => r.space === id);

export function ratingFor(reviews, id) {
  const rows = reviewsFor(reviews, id);
  if (!rows.length) return { avg: 0, count: 0 };
  return { avg: rows.reduce((a, r) => a + Number(r.stars || 0), 0) / rows.length, count: rows.length };
}

export const byNewest = (rows) => rows.slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

export const initials = (name = "") => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
