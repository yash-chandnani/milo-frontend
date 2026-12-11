import Link from "next/link";

/** Sliding Sign In / Create Account switch. Keeps ?next= between the two pages. */
export default function AuthModeSwitch({ mode, next = "/" }) {
  const q = next && next !== "/" ? `?next=${encodeURIComponent(next)}` : "";
  const tab = (key, href, label) => (
    <Link
      href={href + q}
      role="tab"
      aria-selected={mode === key}
      className={`relative z-10 py-2 text-center text-label-lg transition-colors duration-state ${mode === key ? "text-white" : "text-text-muted hover:text-ink"}`}
    >
      {label}
    </Link>
  );
  return (
    <div role="tablist" aria-label="Authentication mode" className="relative grid grid-cols-2 p-1 rounded bg-surface border border-outline">
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded bg-ink transition-transform duration-enter"
        style={{ transform: mode === "signup" ? "translateX(100%)" : "translateX(0)" }}
      />
      {tab("signin", "/login", "Sign In")}
      {tab("signup", "/register", "Create Account")}
    </div>
  );
}
