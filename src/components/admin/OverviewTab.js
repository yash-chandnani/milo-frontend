"use client";

import Icon from "@/components/ui/Icon";
import StatusBadge from "@/components/ui/StatusBadge";
import useAdminData from "./useAdminData";
import { admin } from "@/services/api";
import { arrivalText, money, timeText } from "@/lib/format";

const KPIS = [
  ["pendingListings", "Listings to review", "pending_actions", "listings", true],
  ["newEnquiries", "New enquiries", "mark_chat_unread", "enquiries", true],
  ["activeSpaces", "Live spaces", "local_parking", "spaces"],
  ["users", "Users", "group", "users"],
];
const MINOR = [
  ["hiddenSpaces", "Hidden spaces", "spaces"], ["unverifiedUsers", "Unverified users", "users"],
  ["conversations", "Chats", "chats"], ["messagesToday", "Messages in 24 h", "chats"],
];

function Kpi({ value, label, icon, hot, onClick }) {
  const alert = hot && value > 0;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-lg border p-5 flex flex-col gap-4 transition-all duration-state hover:-translate-y-0.5 hover:shadow-card ${
        alert ? "bg-ink text-white border-ink" : "bg-surface-card border-outline"
      }`}
    >
      <span className={`w-10 h-10 rounded grid place-items-center ${alert ? "bg-lime text-on-lime" : "bg-lime-light text-ink"}`}>
        <Icon name={icon} className="text-[22px]" />
      </span>
      <span>
        <strong className="block font-display text-[40px] leading-none font-bold tabular">{value ?? "…"}</strong>
        <span className={`label-mono ${alert ? "text-lime" : "text-text-muted"}`}>{label}</span>
      </span>
    </button>
  );
}

function Panel({ title, action, onAction, children }) {
  return (
    <section className="card rounded-lg flex flex-col">
      <header className="flex items-center justify-between px-5 py-4 border-b border-outline">
        <h2 className="font-display text-title-md">{title}</h2>
        <button type="button" onClick={onAction} className="text-body-sm font-semibold inline-flex items-center gap-1 hover:underline">
          {action} <Icon name="arrow_forward" className="text-[16px]" />
        </button>
      </header>
      <div className="divide-y divide-outline">{children}</div>
    </section>
  );
}

const Empty = ({ text }) => <p className="px-5 py-8 text-center text-body-sm text-text-muted">{text}</p>;

export default function OverviewTab({ onOpen, stats }) {
  const subs = useAdminData(() => admin.submissions({ status: "In review", limit: 5 }));
  const enq = useAdminData(() => admin.enquiries({ status: "New", limit: 5 }));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {KPIS.map(([key, label, icon, tab, hot]) => (
          <Kpi key={key} value={stats?.[key]} label={label} icon={icon} hot={hot} onClick={() => onOpen(tab)} />
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-outline rounded-lg overflow-hidden border border-outline">
        {MINOR.map(([key, label, tab]) => (
          <button key={key} type="button" onClick={() => onOpen(tab)} className="bg-surface-card px-4 py-3 flex items-center justify-between hover:bg-surface">
            <span className="label-mono text-text-muted">{label}</span>
            <strong className="font-mono text-mono-md">{stats?.[key] ?? "…"}</strong>
          </button>
        ))}
      </div>

      <p className="label-mono text-text-muted flex items-center gap-2 pt-2">
        <span className="w-2 h-2 rounded-full bg-lime" /> Needs attention
      </p>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Panel title="Listings waiting for review" action="Review all" onAction={() => onOpen("listings")}>
          {subs.data && !subs.data.length ? <Empty text="All caught up. No listings to review." /> : null}
          {subs.data?.map((s) => (
            <button key={s.id} type="button" onClick={() => onOpen("listings")} className="w-full text-left px-5 py-3.5 flex items-center gap-3 hover:bg-surface">
              <span className="w-9 h-9 rounded bg-surface border border-outline grid place-items-center shrink-0">
                <Icon name={s.kind === "EV charging" ? "ev_station" : "local_parking"} className="text-[20px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-label-lg truncate">{s.title}</span>
                <span className="block text-body-sm text-text-muted truncate">
                  {s.area} · ₹{money(s.price)}{s.unit === "kWh" ? "/kWh" : "/hr"} · {s.contact_name}
                </span>
              </span>
              <span className="font-mono text-[11px] text-text-muted">{timeText(s.createdAt)}</span>
            </button>
          ))}
        </Panel>

        <Panel title="New enquiries" action="Open enquiries" onAction={() => onOpen("enquiries")}>
          {enq.data && !enq.data.length ? <Empty text="No new enquiries right now." /> : null}
          {enq.data?.map((e) => (
            <button key={e.id} type="button" onClick={() => onOpen("enquiries")} className="w-full text-left px-5 py-3.5 flex items-center gap-3 hover:bg-surface">
              <span className="w-9 h-9 rounded-full bg-lime text-on-lime grid place-items-center shrink-0 font-display text-[13px] font-bold">
                {e.buyerName.split(" ").map((p) => p[0]).slice(0, 2).join("")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-label-lg truncate">{e.buyerName} → {e.sellerName}</span>
                <span className="block text-body-sm text-text-muted truncate">
                  {e.spaceTitle}{e.arrivalAt ? ` · ${arrivalText(e.arrivalAt)}` : ""}
                </span>
              </span>
              <StatusBadge status={e.status} />
            </button>
          ))}
        </Panel>
      </div>
    </div>
  );
}
