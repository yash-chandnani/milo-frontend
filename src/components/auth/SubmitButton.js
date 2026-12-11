import Icon from "@/components/ui/Icon";

/** Lime submit button with a spinner while busy. */
export default function SubmitButton({ busy, children, busyText, disabled }) {
  return (
    <button
      type="submit"
      disabled={busy || disabled}
      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-lime text-on-lime hover:bg-lime-dark active:scale-[0.99] text-label-lg transition-all duration-state disabled:opacity-60"
    >
      {busy ? <span className="w-4 h-4 border-2 border-on-lime border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : null}
      <span>{busy ? busyText : children}</span>
      {!busy ? <Icon name="arrow_forward" className="text-[18px]" /> : null}
    </button>
  );
}
