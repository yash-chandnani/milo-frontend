/** Card row used by every admin list. */
export default function AdminRow({ children, aside }) {
  return (
    <article className="card p-4 sm:p-5 flex flex-col lg:flex-row gap-4 lg:items-start justify-between">
      <div className="min-w-0 flex-1 flex flex-col gap-1.5">{children}</div>
      {aside ? <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 shrink-0">{aside}</div> : null}
    </article>
  );
}

export function Contact({ label, children }) {
  return (
    <p className="font-mono text-[12px] uppercase tracking-wide text-ink">
      <span className="text-text-muted">{label}: </span>
      {children}
    </p>
  );
}
