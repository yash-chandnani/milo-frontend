/** Checkbox chips. Controlled: values + onChange(newValues). */
export default function CheckGrid({ options, values, onChange }) {
  const toggle = (opt) => onChange(values.includes(opt) ? values.filter((v) => v !== opt) : [...values, opt]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = values.includes(opt);
        return (
          <label
            key={opt}
            className={`cursor-pointer select-none px-3 py-2 rounded text-body-sm font-medium border transition-colors duration-state ${
              on ? "bg-ink text-white border-ink" : "bg-surface-card border-outline hover:border-ink"
            }`}
          >
            <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(opt)} />
            {opt}
          </label>
        );
      })}
    </div>
  );
}
