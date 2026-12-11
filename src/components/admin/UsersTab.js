"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import StatusBadge from "@/components/ui/StatusBadge";
import AdminRow from "./AdminRow";
import AdminToolbar from "./AdminToolbar";
import useAdminData, { useAction } from "./useAdminData";
import useDebounced from "./useDebounced";
import { admin } from "@/services/api";
import { whenText } from "@/lib/format";

export default function UsersTab() {
  const [search, setSearch] = useState("");
  const q = useDebounced(search.trim());
  const { data, loading, reload } = useAdminData(() => admin.users({ q }), [q]);
  const act = useAction(reload);
  return (
    <>
      <AdminToolbar search={search} onSearch={setSearch} />
      {loading && !data ? <Spinner /> : null}
      {data && !data.length ? <EmptyState icon="person_search" title="No users found." text="Try another search." /> : null}
      {data?.map((u) => (
        <AdminRow
          key={u.id}
          aside={
            <>
              <div className="flex flex-wrap gap-1.5">
                {u.role === "admin" ? <StatusBadge status="Admin" /> : null}
                <StatusBadge status={u.verified ? "Verified" : "New"} />
                {u.blocked ? <StatusBadge status="Blocked" /> : null}
              </div>
              {u.role !== "admin" ? (
                <Button variant={u.blocked ? "outline" : "danger"} size="sm" onClick={() => act(() => admin.setUser(u.id, { blocked: !u.blocked }), u.blocked ? "User unblocked." : "User blocked.")}>
                  {u.blocked ? "Unblock" : "Block"}
                </Button>
              ) : null}
            </>
          }
        >
          <h3 className="font-display text-title-md">{u.name}</h3>
          <p className="font-mono text-[12px] uppercase tracking-wide">{u.email}{u.phone ? ` · ${u.phone}` : ""}{u.google ? " · Google" : ""}</p>
          <p className="font-mono text-[11px] uppercase text-text-muted">
            Joined {whenText(u.createdAt)}{u.lastLoginAt ? ` · last sign-in ${whenText(u.lastLoginAt)}` : ""}
          </p>
        </AdminRow>
      ))}
    </>
  );
}
