"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";

export const SECTIONS = [
  { key: "overview", label: "Overview", icon: "space_dashboard" },
  { key: "listings", label: "Listing requests", icon: "add_business", count: "pendingListings" },
  { key: "enquiries", label: "Enquiries", icon: "forum", count: "newEnquiries" },
  { key: "spaces", label: "Spaces", icon: "local_parking" },
  { key: "users", label: "Users", icon: "group" },
  { key: "chats", label: "Chats", icon: "chat" },
];

/** Dark sidebar (desktop) / scrolling pill bar (mobile). */
export default function AdminSidebar({ active, onChange, stats }) {
  const badge = (s) => (s.count && stats?.[s.count] ? stats[s.count] : null);
  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col gap-1 bg-ink text-white rounded-lg p-3 sticky top-20 h-fit">
        <p className="label-mono text-lime px-3 pt-2 pb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime" /> Admin panel
        </p>
        {SECTIONS.map((s) => {
          const on = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => onChange(s.key)}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-label-lg text-left transition-colors duration-state ${
                on ? "bg-lime text-on-lime" : "text-text-soft hover:bg-ink-soft hover:text-white"
              }`}
            >
              <Icon name={s.icon} fill={on} className="text-[20px]" />
              <span className="flex-1">{s.label}</span>
              {badge(s) ? (
                <span className={`min-w-[22px] h-[22px] px-1.5 rounded-full font-mono text-[11px] font-bold grid place-items-center ${on ? "bg-ink text-lime" : "bg-lime text-on-lime"}`}>
                  {badge(s)}
                </span>
              ) : null}
            </button>
          );
        })}
        <div className="border-t border-ink-muted mt-3 pt-3">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded text-body-sm text-text-soft hover:text-white">
            <Icon name="arrow_back" className="text-[18px]" /> Back to site
          </Link>
        </div>
      </aside>

      {/* Mobile */}
      <nav aria-label="Admin sections" className="lg:hidden flex gap-2 overflow-x-auto scrollbar-none -mx-page-margin px-page-margin">
        {SECTIONS.map((s) => {
          const on = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => onChange(s.key)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded whitespace-nowrap text-label-lg ${on ? "bg-ink text-lime" : "bg-surface-card border border-outline"}`}
            >
              <Icon name={s.icon} className="text-[18px]" /> {s.label}
              {badge(s) ? <span className="font-mono text-[11px] bg-lime text-on-lime rounded-full px-1.5">{badge(s)}</span> : null}
            </button>
          );
        })}
      </nav>
    </>
  );
}
