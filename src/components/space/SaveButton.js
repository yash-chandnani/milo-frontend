"use client";

import Icon from "@/components/ui/Icon";
import { useApp } from "@/context/AppContext";

export default function SaveButton({ spaceId, className = "" }) {
  const { isSaved, toggleSave } = useApp();
  const saved = isSaved(spaceId);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved bays" : "Save bay"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSave(spaceId);
      }}
      className={`w-9 h-9 grid place-items-center rounded-full bg-white/95 border border-outline text-ink hover:border-ink transition-colors duration-state ${className}`}
    >
      <Icon name="bookmark" fill={saved} className="text-[20px]" />
    </button>
  );
}
