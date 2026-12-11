/** 01 / 02 / 03 progress bar. */
export default function StepBar({ steps, current, onJump }) {
  return (
    <ol className="grid grid-cols-3 gap-3 sm:gap-4">
      {steps.map((label, i) => {
        const done = i < current;
        const on = i === current;
        return (
          <li key={label}>
            <button
              type="button"
              disabled={i > current}
              onClick={() => onJump(i)}
              className={`w-full text-left border-t-2 pt-2 transition-colors duration-state ${on || done ? "border-ink" : "border-outline"} disabled:cursor-default`}
            >
              <span className="block font-mono text-label-sm text-text-muted">0{i + 1}</span>
              <span className={`block text-body-sm sm:text-label-lg ${on ? "text-ink font-semibold" : "text-text-muted"}`}>{label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
