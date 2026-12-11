export default function StatCard({ label, value, icon, onClick }) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`card p-4 sm:p-5 text-left flex flex-col gap-2 ${onClick ? "hover:border-ink transition-colors duration-state" : ""}`}
    >
      <span className="label-mono text-text-muted">{label}</span>
      <strong className="font-display text-headline-md tabular flex items-center gap-1">
        {value}
        {icon ? <span className="text-[22px]">{icon}</span> : null}
      </strong>
    </Tag>
  );
}
