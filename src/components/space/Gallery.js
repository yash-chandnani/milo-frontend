import SpaceImage from "./SpaceImage";

export default function Gallery({ space, images }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="relative md:col-span-2 aspect-[4/3] md:aspect-auto md:h-[420px] rounded-lg overflow-hidden border border-outline bg-surface">
        <SpaceImage space={space} src={images[0]} sizes="(max-width: 768px) 100vw, 66vw" priority />
      </div>
      <div className="hidden md:grid grid-rows-2 gap-3 h-[420px]">
        {images.slice(1, 3).map((src, i) => (
          <div key={src} className="relative rounded-lg overflow-hidden border border-outline bg-surface">
            <SpaceImage space={space} src={src} alt={`${space.title} view ${i + 2}`} sizes="33vw" />
          </div>
        ))}
      </div>
    </div>
  );
}
