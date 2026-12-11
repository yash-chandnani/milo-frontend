const STYLES = {
  new: "bg-surface text-ink border border-outline",
  "owner replied": "bg-lime-light text-ink",
  confirmed: "bg-lime text-on-lime",
  contacted: "bg-lime-light text-ink",
  connected: "bg-lime text-on-lime",
  closed: "bg-ink text-white",
  "in review": "bg-surface text-ink border border-outline",
  approved: "bg-lime text-on-lime",
  "needs changes": "bg-[#FFF3C4] text-ink",
  rejected: "bg-ink text-white",
  live: "bg-lime text-on-lime",
  hidden: "bg-ink text-white",
  verified: "bg-lime-light text-ink",
  blocked: "bg-error text-white",
  admin: "bg-ink text-lime",
};

export default function StatusBadge({ status, className = "" }) {
  const s = String(status || "New");
  return (
    <span className={`inline-flex items-center rounded-sm px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide ${STYLES[s.toLowerCase()] || STYLES.new} ${className}`}>
      {s}
    </span>
  );
}
