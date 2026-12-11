/** Small mono kicker with an optional lime dot. */
export default function SectionLabel({ children, dot = false, tone = "muted", className = "" }) {
  const color = tone === "lime" ? "text-lime" : tone === "dark" ? "text-ink" : "text-text-muted";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {dot ? <span className="w-2 h-2 rounded-full bg-lime shrink-0" aria-hidden="true" /> : null}
      <span className={`label-mono ${color}`}>{children}</span>
    </span>
  );
}
