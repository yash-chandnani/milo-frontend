import Icon from "./Icon";

export default function Stars({ value = 0, className = "" }) {
  const n = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return (
    <span className={`inline-flex text-ink ${className}`} role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" fill={i <= n} className={`text-[16px] ${i <= n ? "" : "text-text-soft"}`} />
      ))}
    </span>
  );
}
