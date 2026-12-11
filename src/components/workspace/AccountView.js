"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Spinner from "@/components/ui/Spinner";
import { useApp } from "@/context/AppContext";
import { useRealtime } from "@/context/RealtimeContext";
import { initials } from "@/lib/format";

/** Mobile "Account" tab: profile and shortcuts. */
export default function AccountView() {
  const { user, authReady, signOut, requireVerified } = useApp();
  const { unread } = useRealtime();

  if (!authReady) return <Spinner />;
  if (!user) {
    return (
      <div className="card rounded-lg p-6 flex flex-col gap-4">
        <h1 className="font-display text-headline-md">Your Milo account</h1>
        <p className="text-body-md text-text-muted">Sign in to message owners, save bays and list your space. Searching is always free.</p>
        <Button href="/login?next=/account" wide>Sign in</Button>
        <Button variant="outline" href="/register?next=/account" wide>Create an account</Button>
      </div>
    );
  }

  const links = [
    ["/workspace", "dashboard", "My Workspace"],
    ["/messages", "chat", `Messages${unread ? ` (${unread})` : ""}`],
    ["/workspace?tab=saved", "bookmark", "Saved bays"],
    ["/sell", "add_business", "List a space"],
    ...(user.role === "admin" ? [["/admin", "admin_panel_settings", "Admin panel"]] : []),
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="card rounded-lg p-6 flex items-center gap-4">
        {user.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar} alt="" className="w-14 h-14 rounded-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="w-14 h-14 rounded-full bg-lime text-on-lime grid place-items-center font-display text-title-md font-bold">{initials(user.name)}</span>
        )}
        <div className="min-w-0">
          <h1 className="font-display text-headline-md truncate">{user.name}</h1>
          <p className="text-body-sm text-text-muted truncate">{user.email}{user.verified ? "" : " · not verified"}</p>
        </div>
      </div>
      {!user.verified ? <Button onClick={() => requireVerified()}>Verify email</Button> : null}
      <nav className="card rounded-lg divide-y divide-outline">
        {links.map(([href, icon, label]) => (
          <Link key={href} href={href} className="flex items-center gap-3 px-5 py-4 hover:bg-surface">
            <Icon name={icon} className="text-[22px]" />
            <span className="flex-1 text-label-lg">{label}</span>
            <Icon name="chevron_right" className="text-[20px] text-text-muted" />
          </Link>
        ))}
      </nav>
      <Button variant="outline" icon="logout" onClick={signOut}>Sign out</Button>
    </div>
  );
}
