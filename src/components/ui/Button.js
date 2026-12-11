import Link from "next/link";
import Icon from "./Icon";

const VARIANTS = {
  primary: "bg-lime text-on-lime hover:bg-lime-dark",
  dark: "bg-ink text-white hover:bg-ink-muted",
  outline: "bg-surface-card text-ink border border-outline hover:border-ink",
  "outline-dark": "bg-transparent text-white border border-ink-muted hover:border-lime",
  ghost: "bg-transparent text-ink hover:bg-surface",
  danger: "bg-surface-card text-error border border-outline hover:border-error",
};
const SIZES = { sm: "px-3 py-2 text-body-sm font-semibold", md: "px-4 py-2.5 text-label-lg", lg: "px-5 py-3.5 text-label-lg" };

/**
 * Reusable button / link.
 * variant: primary | dark | outline | outline-dark | ghost | danger    size: sm | md | lg
 * href → Link (external opens a new tab); otherwise <button>. icon / iconRight: Material Symbol names.
 */
export default function Button({
  variant = "primary", size = "md", wide = false, href, external = false, icon, iconRight,
  className = "", type = "button", children, ...rest
}) {
  const cls = [
    "inline-flex items-center justify-center gap-2 rounded font-body transition-colors duration-state",
    "disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
    VARIANTS[variant], SIZES[size], wide && "w-full", className,
  ].filter(Boolean).join(" ");
  const content = (
    <>
      {icon ? <Icon name={icon} className="text-[18px]" /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} className="text-[18px]" /> : null}
    </>
  );
  if (href && external) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer" {...rest}>{content}</a>;
  if (href) return <Link className={cls} href={href} {...rest}>{content}</Link>;
  return <button className={cls} type={type} {...rest}>{content}</button>;
}
