export default function Spinner({ label = "Loading" }) {
  return (
    <div className="flex items-center gap-2 text-text-muted label-mono py-6 justify-center" role="status">
      <span className="w-3 h-3 rounded-full border-2 border-text-soft border-t-transparent animate-spin" />
      {label}
    </div>
  );
}
