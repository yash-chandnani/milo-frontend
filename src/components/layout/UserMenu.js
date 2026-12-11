"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useApp } from "@/context/AppContext";

export default function UserMenu() {
  const { user, signOut } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const initials = user.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded border border-ink-muted hover:border-lime pl-1 pr-2 py-1"
      >
        {user.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar} alt="" className="w-7 h-7 rounded-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="w-7 h-7 rounded-full bg-lime text-on-lime grid place-items-center font-display text-[12px] font-bold">{initials}</span>
        )}
        <Icon name="expand_more" className="text-[18px] text-text-soft" />
      </button>
      {open ? (
        <div role="menu" className="absolute right-0 mt-2 w-60 rounded-md bg-surface-card text-ink border border-outline shadow-card p-2 animate-fade-up">
          <div className="px-3 py-2 border-b border-outline mb-1">
            <p className="font-display text-title-md truncate">{user.name}</p>
            <p className="text-body-sm text-text-muted truncate">{user.email}</p>
          </div>
          {[
            ["/workspace", "dashboard", "My Workspace"],
            ["/messages", "chat", "Messages"],
            ...(user.role === "admin" ? [["/admin", "admin_panel_settings", "Admin panel"]] : []),
          ].map(([href, icon, label]) => (
            <Link key={href} href={href} role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded hover:bg-surface text-label-lg">
              <Icon name={icon} className="text-[20px]" /> {label}
            </Link>
          ))}
          <button type="button" role="menuitem" onClick={() => { setOpen(false); signOut(); }} className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-surface text-label-lg text-left">
            <Icon name="logout" className="text-[20px]" /> Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
