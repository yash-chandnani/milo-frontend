"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import StatCard from "@/components/ui/StatCard";
import Tabs from "@/components/ui/Tabs";
import SpaceGrid from "@/components/space/SpaceGrid";
import EnquiryRow from "./EnquiryRow";
import ListingRow from "./ListingRow";
import OwnerRequestRow from "./OwnerRequestRow";
import { useApp } from "@/context/AppContext";
import * as api from "@/services/api";

export default function WorkspaceView() {
  const { user, authReady, signIn, requireVerified, enquiries, submissions, saved, spaceById } = useApp();
  const params = useSearchParams();
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const tab = params.get("tab") || "enquiries";

  const loadOwner = useCallback(() => {
    if (!user) return;
    api.myStats().then(setStats).catch(() => {});
    if (user.verified) api.owner.enquiries().then(setRequests).catch(() => {});
  }, [user]);
  useEffect(() => { loadOwner(); }, [loadOwner]);

  const setTab = (t) => router.replace(`/workspace?tab=${t}`, { scroll: false });

  if (!authReady) return <Spinner />;
  if (!user) {
    return (
      <EmptyState
        icon="dashboard"
        title="Sign in to see your workspace."
        text="Your enquiries, saved bays and listed spaces live here. Searching stays free without an account."
        action={<Button onClick={signIn}>Sign in</Button>}
      />
    );
  }

  const savedSpaces = saved.map((r) => spaceById(r.space)).filter(Boolean);
  const isOwner = (stats?.listedBays || 0) > 0 || requests.length > 0;
  const tabs = [
    { key: "enquiries", label: "Driver Enquiries", count: enquiries.length },
    ...(isOwner ? [{ key: "requests", label: "Requests on my bays", count: requests.length }] : []),
    { key: "listings", label: "My Listed Spaces", count: submissions.length },
    { key: "saved", label: "Saved Bays", count: savedSpaces.length },
  ];

  return (
    <div className="flex flex-col gap-6">
      {!user.verified ? (
        <div className="rounded-md bg-lime-light border border-lime px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-body-md">Verify your email to chat, review and list spaces.</p>
          <Button variant="dark" size="sm" onClick={() => requireVerified()}>Verify email</Button>
        </div>
      ) : null}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Active enquiries" value={stats ? stats.activeEnquiries : "…"} onClick={() => setTab("enquiries")} />
        <StatCard label="My listed bays" value={stats ? stats.listedBays : "…"} onClick={() => setTab(isOwner ? "requests" : "listings")} />
        <StatCard label="Commission paid" value="₹0" />
        <StatCard label={isOwner ? "Owner rating" : "Saved bays"} value={isOwner ? (stats?.ownerRating ?? "—") : savedSpaces.length} icon={isOwner && stats?.ownerRating ? "★" : null} onClick={isOwner ? undefined : () => setTab("saved")} />
      </div>

      <Tabs tabs={tabs} active={tab} onChange={setTab} label="Workspace sections" className="pb-4 border-b border-outline" />

      <div role="tabpanel" className="flex flex-col gap-3">
        {tab === "enquiries" ? (
          enquiries.length ? enquiries.map((e) => <EnquiryRow key={e.id} e={e} />) : (
            <EmptyState icon="forum" title="No enquiries yet." text="Open a space and send the owner an enquiry. It shows up here with its status." href="/explore" linkLabel="Find a spot" />
          )
        ) : null}

        {tab === "requests" ? (
          requests.length ? requests.map((e) => <OwnerRequestRow key={e.id} e={e} onChange={loadOwner} />) : (
            <EmptyState icon="inbox" title="No requests yet." text="When drivers enquire about your bays, they appear here." />
          )
        ) : null}

        {tab === "listings" ? (
          submissions.length ? submissions.map((s) => <ListingRow key={s.id} s={s} />) : (
            <EmptyState icon="add_business" title="No listings yet." text="List a garage, driveway or EV socket. It appears here while we review it." href="/sell" linkLabel="List a space" />
          )
        ) : null}

        {tab === "saved" ? (
          savedSpaces.length ? <SpaceGrid spaces={savedSpaces} /> : (
            <EmptyState icon="bookmark" title="No saved bays yet." text="Tap the bookmark on any space to keep it here." href="/explore" linkLabel="Find parking" />
          )
        ) : null}
      </div>
    </div>
  );
}
