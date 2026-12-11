"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Spinner from "@/components/ui/Spinner";
import Tag from "@/components/ui/Tag";
import SpaceImage from "@/components/space/SpaceImage";
import useAdminData, { useAction } from "./useAdminData";
import useDebounced from "./useDebounced";
import { admin } from "@/services/api";
import { useApp } from "@/context/AppContext";
import { money } from "@/lib/format";

const FILTERS = [
  ["all", "All"],
  ["live", "Live"],
  ["hidden", "Hidden"],
  ["unverified", "Unverified"],
  ["ev", "EV"],
];

/** Small square icon button with a tooltip label. */
function IconBtn({
  icon,
  label,
  onClick,
  href,
  danger = false,
  active = false,
}) {
  const cls = `w-9 h-9 grid place-items-center rounded border transition-colors duration-state ${
    danger
      ? "border-outline text-error hover:border-error"
      : active
        ? "border-ink bg-ink text-lime"
        : "border-outline hover:border-ink"
  }`;
  const inner = <Icon name={icon} fill={active} className="text-[18px]" />;
  return href ? (
    <Link href={href} className={cls} title={label} aria-label={label}>
      {inner}
    </Link>
  ) : (
    <button
      type="button"
      onClick={onClick}
      className={cls}
      title={label}
      aria-label={label}
    >
      {inner}
    </button>
  );
}

function DetailsEditor({ s, act, onDone }) {
  const [f, setF] = useState({
    free: s.free,
    spots: s.spots,
    price: s.price / 100,
    hours: s.hours || "",
    bay_height: s.bayHeight || "",
    security: s.security || "",
    ev_rate: s.evRate ? s.evRate / 100 : "",
    landmark: s.landmark || "",
  });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const save = () =>
    act(
      () =>
        admin.setSpace(s.id, {
          free: Number(f.free),
          spots: Number(f.spots),
          price: Math.round(Number(f.price) * 100),
          hours: f.hours,
          bay_height: f.bay_height,
          security: f.security,
          landmark: f.landmark,
          ev_rate:
            f.ev_rate === "" ? null : Math.round(Number(f.ev_rate) * 100),
        }),
      "Details saved.",
    ).then(onDone);

  const field = (k, label, type = "text") => (
    <label key={k} className="flex flex-col gap-1">
      <span className="label-mono text-text-muted">{label}</span>
      <input
        type={type}
        className="input py-2"
        value={f[k]}
        onChange={set(k)}
      />
    </label>
  );

  return (
    <div className="border-t border-outline bg-surface p-4 flex flex-col gap-3 animate-fade-up">
      <div className="grid grid-cols-2 gap-2">
        {field("free", "Free now", "number")}
        {field("spots", "Total", "number")}
        {field("price", s.unit === "kWh" ? "₹ / kWh" : "₹ / hr", "number")}
        {field("ev_rate", "EV ₹ / kWh", "number")}
        {field("hours", "Hours")}
        {field("bay_height", "Bay height")}
        {field("security", "Security")}
        {field("landmark", "Landmark")}
      </div>
      <div className="flex gap-2">
        <Button size="sm" icon="check" onClick={save}>
          Save
        </Button>
        <Button variant="ghost" size="sm" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function SpaceAdminCard({ s, act, editing, onEdit }) {
  const ev = s.kind === "EV charging";
  const pct = s.spots ? Math.round((s.free / s.spots) * 100) : 0;

  return (
    <article
      className={`card rounded-lg overflow-hidden flex flex-col ${s.active ? "" : "opacity-80"}`}
    >
      <div className="relative aspect-[16/9] bg-surface">
        <SpaceImage
          space={s}
          sizes="(max-width: 768px) 100vw, 400px"
          className={s.active ? "" : "grayscale"}
        />
        <div className="absolute inset-x-0 top-0 p-3 flex justify-between gap-2">
          <div className="flex gap-1.5">
            <Tag tone={s.active ? "lime" : "dark"}>
              {s.active ? "Live" : "Hidden"}
            </Tag>
            {s.verified ? (
              <Tag tone="dark" icon="verified">
                Verified
              </Tag>
            ) : null}
          </div>
          <Tag tone="white" icon={ev ? "ev_station" : "local_parking"}>
            {ev ? "EV" : "Parking"}
          </Tag>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label-mono text-text-muted truncate">
              {[s.spaceType || s.kind, s.area].join(" · ")}
            </p>
            <h3 className="font-display text-title-md truncate">{s.title}</h3>
          </div>
          <span className="font-mono text-mono-md font-semibold shrink-0">
            ₹{money(s.price)}
            {ev ? "/kWh" : "/hr"}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-body-sm">
            <span className="text-text-muted">Availability</span>
            <span className="font-mono">
              {s.free} / {s.spots} free
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-surface overflow-hidden border border-outline">
            <div className="h-full bg-lime" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-body-sm">
          <span className="inline-flex items-center gap-1.5 text-text-muted">
            <Icon name="forum" className="text-[16px] text-ink" />{" "}
            {s.enquiries || 0}{" "}
            {(s.enquiries || 0) === 1 ? "enquiry" : "enquiries"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-text-muted truncate">
            <Icon name="schedule" className="text-[16px] text-ink" />{" "}
            {s.hours || "—"}
          </span>
        </div>

        <div className="rounded border border-outline bg-surface px-3 py-2 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-ink text-white grid place-items-center font-display text-[11px] font-bold shrink-0">
            {(s.host || "?")
              .split(" ")
              .map((p) => p[0])
              .slice(0, 2)
              .join("")}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-label-lg truncate">{s.host}</span>
            <span className="block font-mono text-[11px] text-text-muted truncate">
              {s.ownerPhone || "no phone"}
              {s.ownerEmail ? ` · ${s.ownerEmail}` : ""}
            </span>
          </span>
          {s.ownerPhone ? (
            <IconBtn
              icon="call"
              label="Call owner"
              href={`tel:${s.ownerPhone}`}
            />
          ) : null}
        </div>

        <div className="mt-auto pt-3 border-t border-outline flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            <IconBtn
              icon="open_in_new"
              label="Open space"
              href={`/space/${s.id}`}
            />
            <IconBtn
              icon="edit"
              label="Edit details"
              active={editing}
              onClick={onEdit}
            />
            <IconBtn
              icon="verified"
              label={s.verified ? "Remove verification" : "Mark as verified"}
              active={s.verified}
              onClick={() =>
                act(
                  () => admin.setSpace(s.id, { verified: !s.verified }),
                  s.verified ? "Verification removed." : "Marked as verified.",
                )
              }
            />
            <IconBtn
              icon={s.active ? "visibility_off" : "visibility"}
              label={s.active ? "Hide from search" : "Show in search"}
              onClick={() =>
                act(
                  () => admin.setSpace(s.id, { active: !s.active }),
                  s.active ? "Space hidden." : "Space is live.",
                )
              }
            />
          </div>
          <IconBtn
            icon="delete"
            label="Delete space"
            danger
            onClick={() =>
              window.confirm(
                `Delete "${s.title}"? Its reviews, enquiries and chats are deleted too.`,
              ) && act(() => admin.deleteSpace(s.id), "Space deleted.")
            }
          />
        </div>
      </div>

      {editing ? <DetailsEditor s={s} act={act} onDone={onEdit} /> : null}
    </article>
  );
}

export default function SpacesTab() {
  const { reloadSpaces } = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const q = useDebounced(search.trim());
  const { data, loading, reload } = useAdminData(
    () => admin.spaces({ q, limit: 100 }),
    [q],
  );
  const act = useAction(async () => {
    await reload();
    await reloadSpaces();
  });

  const counts = useMemo(() => {
    const rows = data || [];
    return {
      all: rows.length,
      live: rows.filter((s) => s.active).length,
      hidden: rows.filter((s) => !s.active).length,
      unverified: rows.filter((s) => !s.verified).length,
      ev: rows.filter((s) => s.kind === "EV charging").length,
    };
  }, [data]);

  const rows = (data || []).filter((s) =>
    filter === "live"
      ? s.active
      : filter === "hidden"
        ? !s.active
        : filter === "unverified"
          ? !s.verified
          : filter === "ev"
            ? s.kind === "EV charging"
            : true,
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {FILTERS.map(([k, l]) => (
            <Chip key={k} active={filter === k} onClick={() => setFilter(k)}>
              {l}{" "}
              <span className="font-mono text-[11px] opacity-70">
                {counts[k]}
              </span>
            </Chip>
          ))}
        </div>
        <label className="relative md:w-72">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-text-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, area or owner"
            className="input py-2 pl-10"
          />
        </label>
      </div>

      {loading && !data ? <Spinner /> : null}
      {data && !rows.length ? (
        <EmptyState
          icon="search_off"
          title="No spaces here."
          text="Try another filter or search."
        />
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-4 items-start">
        {rows.map((s) => (
          <SpaceAdminCard
            key={s.id}
            s={s}
            act={act}
            editing={editing === s.id}
            onEdit={() => setEditing(editing === s.id ? null : s.id)}
          />
        ))}
      </div>
    </div>
  );
}
