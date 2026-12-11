import Icon from "./Icon";

/** Filter / toggle button. Active = ink. */
export default function Chip({ active = false, icon, onClick, children, className = "" }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-label-lg whitespace-nowrap transition-colors duration-state ${
        active ? "bg-ink text-white" : "bg-surface-card text-ink border border-outline hover:border-ink"
      } ${className}`}
    >
      {icon ? <Icon name={icon} className="text-[18px]" /> : null}
      {children}
    </button>
  );
}
