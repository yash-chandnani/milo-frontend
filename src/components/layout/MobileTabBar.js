"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useRealtime } from "@/context/RealtimeContext";

const TABS = [
  { href: "/", icon: "explore", label: "Explore", match: (p) => p === "/" },
  { href: "/explore?view=map", icon: "map", label: "Map", match: (p) => p.startsWith("/explore") || p.startsWith("/ev") || p.startsWith("/space") },
  { href: "/sell", icon: "add_business", label: "List", match: (p) => p.startsWith("/sell") },
  { href: "/workspace?tab=saved", icon: "bookmark", label: "Bays", match: (p) => p.startsWith("/workspace") },
  { href: "/account", icon: "person", label: "Account", match: (p) => ["/account", "/login", "/register", "/messages", "/verify", "/admin"].some((x) => p.startsWith(x)) },
];

/** Bottom navigation for phones and tablets. */
export default function MobileTabBar() {
  const pathname = usePathname() || "/";
  const { unread } = useRealtime();
  return (
    <nav aria-label="App" className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-ink border-t border-ink-muted pb-safe">
      <ul className="grid grid-cols-5">
        {TABS.map((t) => {
          const on = t.match(pathname);
          return (
            <li key={t.label}>
              <Link href={t.href} className={`relative flex flex-col items-center gap-0.5 py-2.5 ${on ? "text-lime" : "text-text-soft"}`}>
                <Icon name={t.icon} fill={on} className="text-[22px]" />
                <span className="font-mono text-[10px] font-semibold">{t.label}</span>
                {t.label === "Account" && unread ? (
                  <span className="absolute top-1.5 right-[calc(50%-18px)] w-2 h-2 rounded-full bg-lime" aria-label="Unread messages" />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
