"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import UserMenu from "./UserMenu";
import { useApp } from "@/context/AppContext";
import { useRealtime } from "@/context/RealtimeContext";

const NAV = [
  { href: "/", label: "Home", match: (p) => p === "/" },
  { href: "/explore", label: "Find Parking", match: (p) => p.startsWith("/explore") || p.startsWith("/space") },
  { href: "/ev", label: "EV Charging", match: (p) => p.startsWith("/ev") },
  { href: "/#how-it-works", label: "How It Works", match: () => false },
  { href: "/workspace", label: "My Workspace", match: (p) => p.startsWith("/workspace") },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const { user, authReady, signIn } = useApp();
  const { unread } = useRealtime();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const nav = [
    ...NAV,
    ...(user ? [{ href: "/messages", label: "Messages", match: (p) => p.startsWith("/messages"), badge: unread }] : []),
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin", match: (p) => p.startsWith("/admin") }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-ink text-white border-b border-ink-muted">
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <Logo className="h-8 sm:h-9" />

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {nav.map((item) => {
            const on = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-label-lg py-1 border-b-2 transition-colors duration-state ${
                  on ? "text-lime border-lime" : "text-text-soft border-transparent hover:text-white"
                }`}
              >
                {item.label}
                {item.badge ? (
                  <span className="absolute -top-2 -right-4 min-w-[18px] h-[18px] px-1 rounded-full bg-lime text-on-lime font-mono text-[10px] font-bold grid place-items-center">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {authReady && !user ? (
            <Button variant="outline-dark" className="hidden sm:inline-flex" onClick={signIn}>
              Sign In
            </Button>
          ) : null}
          {user ? <UserMenu /> : null}
          <Button href="/sell" className="hidden sm:inline-flex">List a Space</Button>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-grid place-items-center w-10 h-10 rounded border border-ink-muted hover:border-lime"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="lg:hidden border-t border-ink-muted bg-ink-soft animate-fade-up">
          <div className="wrap py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between py-2.5 text-label-lg ${item.match(pathname) ? "text-lime" : "text-white"}`}
              >
                {item.label}
                {item.badge ? <span className="font-mono text-[11px] bg-lime text-on-lime rounded-full px-2">{item.badge}</span> : null}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-3">
              {!user ? <Button variant="outline-dark" onClick={signIn}>Sign In</Button> : null}
              <Button href="/sell" className={user ? "col-span-2" : ""}>List a Space</Button>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
