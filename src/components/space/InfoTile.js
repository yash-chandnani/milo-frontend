export default function InfoTile({ label, value }) {
  return (
    <div className="card p-4 flex flex-col gap-1.5">
      <span className="label-mono text-text-muted">{label}</span>
      <span className="font-mono text-mono-md font-semibold">{value || "—"}</span>
    </div>
  );
}
