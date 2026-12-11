export default function Toast({ text, show }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 -translate-x-1/2 bottom-24 lg:bottom-8 z-[70] max-w-[min(92vw,440px)] rounded-md bg-ink text-white px-4 py-3 text-body-sm shadow-card border border-ink-muted transition-all duration-enter ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      {text}
    </div>
  );
}
