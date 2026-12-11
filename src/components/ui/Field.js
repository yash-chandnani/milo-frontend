/** Label + control. Wraps any input/select/textarea. */
export default function Field({ label, hint, action, className = "", children }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="flex items-center justify-between gap-2">
        <span className="label-mono text-text-muted">{label}</span>
        {action}
      </span>
      {children}
      {hint ? <span className="text-body-sm text-text-muted">{hint}</span> : null}
    </label>
  );
}
