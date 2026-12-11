"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Spinner from "@/components/ui/Spinner";
import SpaceGrid from "@/components/space/SpaceGrid";
import MapPanel from "./MapPanel";
import { useApp } from "@/context/AppContext";
import { filterSpaces, modeConfig } from "@/lib/browse";

const VEHICLES = [["any", "Any vehicle"], ["car", "Car"], ["suv", "SUV"], ["two", "Two wheeler"], ["ev", "EV"]];

/** Shared browse screen for /explore (parking) and /ev (charging). */
export default function BrowseView({ mode = "parking" }) {
  const cfg = modeConfig(mode);
  const params = useSearchParams();
  const router = useRouter();
  const { spaces, reviews, loading } = useApp();

  const [whereInput, setWhereInput] = useState(params.get("where") || "");
  const [where, setWhere] = useState(params.get("where") || "");
  const [vehicle, setVehicle] = useState(params.get("vehicle") || (mode === "ev" ? "ev" : "any"));
  const [area, setArea] = useState("");
  const [quick, setQuick] = useState([]);
  const [sort, setSort] = useState("recommended");
  const [selectedId, setSelectedId] = useState(null);
  const view = params.get("view") === "map" ? "map" : "list";

  useEffect(() => {
    setWhere(params.get("where") || "");
    setWhereInput(params.get("where") || "");
  }, [params]);

  const rows = useMemo(
    () => filterSpaces({ spaces, reviews, mode, where, area, quick, sort, vehicle }),
    [spaces, reviews, mode, where, area, quick, sort, vehicle]
  );
  const areas = useMemo(() => {
    const pool = spaces.filter((s) => (mode === "ev") === (s.kind === "EV charging"));
    return [...new Set(pool.map((s) => s.area))].slice(0, 6);
  }, [spaces, mode]);

  const toggleQuick = (k) => setQuick((q) => (q.includes(k) ? q.filter((x) => x !== k) : [...q, k]));
  const clearAll = () => { setQuick([]); setArea(""); setWhere(""); setWhereInput(""); };
  const setView = (v) => {
    const next = new URLSearchParams(params.toString());
    if (v === "map") next.set("view", "map"); else next.delete("view");
    router.replace(`?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="pb-16">
      {/* Filter bar */}
      <div className="bg-surface-card border-b border-outline">
        <div className="wrap py-4 flex flex-col gap-3">
          <h1 className="sr-only">{cfg.title}</h1>
          <div className="flex flex-col lg:flex-row gap-3">
            <form
              role="search"
              onSubmit={(e) => { e.preventDefault(); setWhere(whereInput); }}
              className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2 rounded-md border border-outline p-1.5"
            >
              <label className="sm:col-span-6 flex items-center gap-2 rounded bg-surface px-3">
                <Icon name="location_on" className="text-[20px] text-text-muted" />
                <input
                  value={whereInput}
                  onChange={(e) => setWhereInput(e.target.value)}
                  placeholder="Bodakdev, Ahmedabad"
                  aria-label="Where"
                  className="w-full border-0 bg-transparent py-2.5 text-body-md focus:ring-0"
                />
              </label>
              <label className="sm:col-span-3 flex items-center gap-2 rounded bg-surface px-3">
                <Icon name="directions_car" className="text-[20px] text-text-muted" />
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  aria-label="Vehicle"
                  className="w-full border-0 bg-transparent py-2.5 pl-0 text-body-md focus:ring-0"
                >
                  {VEHICLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
              <button type="submit" className="sm:col-span-3 inline-flex items-center justify-center gap-2 rounded bg-lime text-on-lime hover:bg-lime-dark py-2.5 text-label-lg">
                <Icon name="search" className="text-[20px]" /> Search
              </button>
            </form>
            <div className="flex gap-2 overflow-x-auto scrollbar-none" role="group" aria-label="Quick filters">
              {cfg.quick.map((q) => (
                <Chip key={q.key} icon={q.icon} active={quick.includes(q.key)} onClick={() => toggleQuick(q.key)}>{q.label}</Chip>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex gap-2 overflow-x-auto scrollbar-none" role="group" aria-label="Neighbourhoods">
              <Chip active={!area} onClick={() => setArea("")}>All Areas</Chip>
              {areas.map((a) => (
                <Chip key={a} active={area === a} onClick={() => setArea(area === a ? "" : a)}>{a}</Chip>
              ))}
            </div>
            <div className="flex items-center gap-3 justify-between sm:justify-end">
              <p className="label-mono text-text-muted whitespace-nowrap">
                {loading ? "Loading" : `${rows.length} ${rows.length === 1 ? "space" : "spaces"} available`} · 0% commission
              </p>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="rounded border-outline text-body-sm py-1.5 pl-2 pr-8 bg-surface-card focus:border-ink focus:ring-0">
                {cfg.sorts.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile list / map switch */}
      <div className="wrap lg:hidden pt-4">
        <div className="grid grid-cols-2 rounded border border-outline bg-surface-card p-1">
          {[["list", "view_list", "List"], ["map", "map", "Map"]].map(([v, icon, label]) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v}
              className={`inline-flex items-center justify-center gap-1.5 rounded py-2 text-label-lg ${view === v ? "bg-ink text-white" : "text-ink"}`}>
              <Icon name={icon} className="text-[18px]" /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={`lg:col-span-7 ${view === "map" ? "hidden lg:block" : ""}`}>
          {loading ? <Spinner label="Loading spaces" /> : null}
          {!loading && !rows.length ? (
            <EmptyState
              icon="search_off"
              title="No spaces match those filters."
              text="Try a wider area or clear a filter."
              action={<Button variant="dark" onClick={clearAll}>Clear filters</Button>}
            />
          ) : null}
          {rows.length ? <SpaceGrid spaces={rows} highlightId={selectedId} onHover={setSelectedId} columns="sm:grid-cols-2" /> : null}
        </div>
        <div className={`lg:col-span-5 lg:sticky lg:top-20 ${view === "map" ? "" : "hidden lg:block"}`}>
          <MapPanel spaces={rows} label={cfg.mapLabel} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
      </div>
    </div>
  );
}
