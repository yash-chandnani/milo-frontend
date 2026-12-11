"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import EmptyState from "@/components/ui/EmptyState";
import SectionLabel from "@/components/ui/SectionLabel";
import Spinner from "@/components/ui/Spinner";
import SpaceGrid from "@/components/space/SpaceGrid";
import { useApp } from "@/context/AppContext";

export default function FeaturedSpaces() {
  const { spaces, loading } = useApp();
  const [area, setArea] = useState("all");

  // Areas that actually have spaces, most listings first
  const areas = useMemo(() => {
    const counts = {};
    spaces.forEach((s) => (counts[s.area] = (counts[s.area] || 0) + 1));
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 5);
  }, [spaces]);

  const shown = spaces
    .filter((s) => area === "all" || s.area === area)
    .sort((a, b) => Number(b.verified) - Number(a.verified) || b.free - a.free)
    .slice(0, 6);

  return (
    <section id="spaces" className="py-14 lg:py-20 border-b border-outline">
      <div className="wrap flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <SectionLabel>Featured spots near you</SectionLabel>
            <h2 className="font-display text-headline-sm md:text-headline-lg text-balance">Spaces ready right now.</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-none -mx-page-margin px-page-margin md:mx-0 md:px-0" role="group" aria-label="Filter by neighbourhood">
            <Chip active={area === "all"} onClick={() => setArea("all")}>All</Chip>
            {areas.map((a) => (
              <Chip key={a} active={area === a} onClick={() => setArea(a)}>{a}</Chip>
            ))}
          </div>
        </div>

        {loading ? <Spinner label="Loading spaces" /> : null}
        {!loading && !shown.length ? (
          <EmptyState title="No spaces here yet." text="Try another neighbourhood, or be the first to list one." href="/sell" linkLabel="List a space" />
        ) : null}
        {shown.length ? <SpaceGrid spaces={shown} /> : null}

        <div className="flex justify-center">
          <Button variant="outline" href="/explore" iconRight="arrow_forward">View all spots</Button>
        </div>
      </div>
    </section>
  );
}
