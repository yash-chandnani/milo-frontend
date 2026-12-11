/** Pill tab bar. tabs: [{ key, label, count }] */
export default function Tabs({ tabs, active, onChange, label, className = "" }) {
  return (
    <div role="tablist" aria-label={label} className={`flex gap-2 overflow-x-auto scrollbar-none ${className}`}>
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(t.key)}
            className={`px-4 py-2.5 rounded text-label-lg whitespace-nowrap transition-colors duration-state ${
              on ? "bg-ink text-white" : "bg-surface-card border border-outline text-ink hover:border-ink"
            }`}
          >
            {t.label}
            {t.count != null ? ` (${t.count})` : ""}
          </button>
        );
      })}
    </div>
  );
}
