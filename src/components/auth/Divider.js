export default function Divider({ label = "Or continue with" }) {
  return (
    <div className="flex items-center gap-3" role="separator">
      <span className="h-px bg-outline flex-1" />
      <span className="label-mono text-text-muted shrink-0">{label}</span>
      <span className="h-px bg-outline flex-1" />
    </div>
  );
}
