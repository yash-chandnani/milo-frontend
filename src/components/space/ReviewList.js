import { timeText } from "@/lib/format";

export default function ReviewList({ reviews }) {
  if (!reviews.length) return <p className="text-body-md text-text-muted">No reviews yet. Be the first driver to write one.</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {reviews.map((r) => (
        <article key={r.id} className="card p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-label-lg">{r.author || "Driver"}</p>
            <span className="font-mono text-[12px] text-text-muted">{Number(r.stars).toFixed(1)} ★</span>
          </div>
          <p className="text-body-sm text-text-muted">{r.words}</p>
          <p className="label-mono text-text-soft">{timeText(r.createdAt)}</p>
        </article>
      ))}
    </div>
  );
}
