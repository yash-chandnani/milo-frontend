"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import AdminSidebar, { SECTIONS } from "./AdminSidebar";
import OverviewTab from "./OverviewTab";
import SubmissionsTab from "./SubmissionsTab";
import EnquiriesTab from "./EnquiriesTab";
import SpacesTab from "./SpacesTab";
import UsersTab from "./UsersTab";
import ChatsTab from "./ChatsTab";
import { useApp } from "@/context/AppContext";
import { admin } from "@/services/api";

const SUBTITLES = {
  overview: "What needs your attention today.",
  listings: "Approve new spaces, or send them back with a note.",
  enquiries: "Drivers and owners side by side. Connect them and update the status.",
  spaces: "Show, hide, verify and correct live spaces.",
  users: "Search accounts and block misuse.",
  chats: "Read conversations, reply as Milo, or close a chat.",
};

export default function AdminView() {
  const { user } = useApp();
  const params = useSearchParams();
  const router = useRouter();
  const tab = SECTIONS.some((s) => s.key === params.get("tab")) ? params.get("tab") : "overview";
  const [stats, setStats] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadStats = () => admin.stats().then(setStats).catch(() => {});
  useEffect(() => { loadStats(); }, [tab, refreshKey]);

  const open = (t) => router.replace(`/admin?tab=${t}`, { scroll: false });
  const current = SECTIONS.find((s) => s.key === tab);

  return (
    <div className="wrap py-6 lg:py-10 pb-24 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6 lg:gap-8 items-start">
      <AdminSidebar active={tab} onChange={open} stats={stats} />

      <div className="min-w-0 flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="label-mono text-text-muted">{user ? `Signed in as ${user.name}` : "Admin"}</p>
            <h1 className="font-display text-headline-sm md:text-headline-lg flex items-center gap-3">
              <Icon name={current.icon} className="text-[32px] hidden md:inline-block" /> {current.label}
            </h1>
            <p className="text-body-md text-text-muted">{SUBTITLES[tab]}</p>
          </div>
          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded border border-outline bg-surface-card px-3.5 py-2 text-label-lg hover:border-ink"
          >
            <Icon name="refresh" className="text-[18px]" /> Refresh
          </button>
        </header>

        <div key={`${tab}-${refreshKey}`} className="flex flex-col gap-3 animate-fade-up">
          {tab === "overview" && <OverviewTab onOpen={open} stats={stats} />}
          {tab === "listings" && <SubmissionsTab />}
          {tab === "enquiries" && <EnquiriesTab />}
          {tab === "spaces" && <SpacesTab />}
          {tab === "users" && <UsersTab />}
          {tab === "chats" && <ChatsTab />}
        </div>
      </div>
    </div>
  );
}
