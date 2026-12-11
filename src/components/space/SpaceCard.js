"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Tag from "@/components/ui/Tag";
import SpaceImage from "./SpaceImage";
import SaveButton from "./SaveButton";
import { useApp } from "@/context/AppContext";
import { chargeTag, freeText, isCovered, priceText, ratingFor, spaceKicker } from "@/lib/format";

/** Listing card (home, browse, saved). */
export default function SpaceCard({ space, highlighted = false, onHover }) {
  const { reviews } = useApp();
  const rating = ratingFor(reviews, space.id);
  const charge = chargeTag(space);

  return (
    <article
      onMouseEnter={onHover ? () => onHover(space.id) : undefined}
      className={`group relative bg-surface-card border rounded-md overflow-hidden flex flex-col h-full transition-all duration-state hover:-translate-y-0.5 hover:shadow-card ${
        highlighted ? "border-ink ring-2 ring-lime" : "border-outline"
      }`}
    >
      <div className="relative aspect-[4/3] bg-surface overflow-hidden">
        <SpaceImage space={space} />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {space.verified ? <Tag tone="dark" icon="verified">Verified</Tag> : null}
        </div>
        <SaveButton spaceId={space.id} className="absolute top-3 right-3 z-10" />
      </div>

      <div className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label-mono text-text-muted truncate">{spaceKicker(space)}</p>
            <h3 className="font-display text-title-md mt-1">
              <Link href={`/space/${space.id}`} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
                {space.title}
              </Link>
            </h3>
          </div>
          <span className="font-mono text-mono-md font-semibold tabular shrink-0">{priceText(space)}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-text-muted">
          <span className="inline-flex items-center gap-1">
            <Icon name="check_circle" className="text-[16px] text-ink" /> {freeText(space)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name={isCovered(space) ? "roofing" : "wb_sunny"} className="text-[16px] text-ink" />
            {isCovered(space) ? "Covered" : "Uncovered"}
          </span>
          {rating.count ? (
            <span className="inline-flex items-center gap-1">
              <Icon name="star" fill className="text-[16px] text-ink" /> {rating.avg.toFixed(1)}
            </span>
          ) : null}
        </div>

        <div className="mt-auto pt-4 border-t border-outline flex items-center justify-between gap-3">
          {charge ? <Tag icon="bolt">{charge}</Tag> : <Tag tone="plain">Parking only</Tag>}
          <span className="inline-flex items-center gap-1 text-label-lg group-hover:gap-2 transition-all duration-state">
            View details <Icon name="arrow_forward" className="text-[18px]" />
          </span>
        </div>
      </div>
    </article>
  );
}
