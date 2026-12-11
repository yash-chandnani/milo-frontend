"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";

const VEHICLES = [
  ["any", "Any vehicle"], ["car", "Car"], ["suv", "SUV"], ["two", "Two wheeler"], ["ev", "EV"],
];

/** Hero search: where + vehicle → /explore or /ev */
export default function SearchCard({ compact = false }) {
  const router = useRouter();
  const [where, setWhere] = useState("");
  const [vehicle, setVehicle] = useState("any");

  const submit = (e) => {
    e.preventDefault();
    const path = vehicle === "ev" ? "/ev" : "/explore";
    const params = new URLSearchParams();
    if (where.trim()) params.set("where", where.trim());
    if (vehicle !== "any" && vehicle !== "ev") params.set("vehicle", vehicle);
    const qs = params.toString();
    router.push(qs ? `${path}?${qs}` : path);
  };

  return (
    <form onSubmit={submit} role="search" className="bg-surface-card text-ink rounded-md p-2 border border-outline grid grid-cols-1 md:grid-cols-12 gap-2">
      <label className="md:col-span-5 flex flex-col justify-center px-3 py-2 rounded hover:bg-surface transition-colors duration-state">
        <span className="label-mono text-text-muted">Where</span>
        <span className="flex items-center gap-2">
          {compact ? <Icon name="search" className="text-[20px] text-text-muted" /> : null}
          <input
            type="text"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            placeholder="Bodakdev, Ahmedabad"
            autoComplete="off"
            aria-label="Where"
            className="w-full border-0 bg-transparent p-0 pt-0.5 text-body-md font-medium placeholder:text-text-soft focus:ring-0"
          />
        </span>
      </label>
      <label className="md:col-span-4 flex flex-col justify-center px-3 py-2 rounded border-t md:border-t-0 md:border-l border-outline hover:bg-surface transition-colors duration-state">
        <span className="label-mono text-text-muted">Vehicle</span>
        <select
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          aria-label="Vehicle"
          className="w-full border-0 bg-transparent p-0 pt-0.5 pr-8 text-body-md font-medium focus:ring-0"
        >
          {VEHICLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <div className="md:col-span-3 flex">
        <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-lime text-on-lime hover:bg-lime-dark text-label-lg transition-colors duration-state">
          <Icon name="search" className="text-[20px]" /> {compact ? "Find Spots" : "Search"}
        </button>
      </div>
    </form>
  );
}
