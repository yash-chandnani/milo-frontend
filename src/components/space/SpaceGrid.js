import SpaceCard from "./SpaceCard";

export default function SpaceGrid({ spaces, highlightId, onHover, columns = "md:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`grid grid-cols-1 ${columns} gap-5 lg:gap-6 items-stretch`} aria-live="polite">
      {spaces.map((s) => (
        <SpaceCard key={s.id} space={s} highlighted={s.id === highlightId} onHover={onHover} />
      ))}
    </div>
  );
}
