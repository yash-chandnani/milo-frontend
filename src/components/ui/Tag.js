import Icon from "./Icon";

/** Small mono tag, e.g. "Type 2 · 7.4 kW". tone: lime | plain | dark */
export default function Tag({ icon, tone = "lime", children, className = "" }) {
  const tones = {
    lime: "bg-lime-light text-ink",
    plain: "bg-surface text-text-muted border border-outline",
    dark: "bg-ink text-lime",
    white: "bg-surface-card text-ink border border-outline",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide ${tones[tone]} ${className}`}>
      {icon ? <Icon name={icon} className="text-[14px]" /> : null}
      {children}
    </span>
  );
}
