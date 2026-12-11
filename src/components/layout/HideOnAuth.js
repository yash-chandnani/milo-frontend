"use client";

import { usePathname } from "next/navigation";

export const AUTH_ROUTES = ["/login", "/register", "/verify", "/forgot-password"];

/** Hides site chrome (header, footer, tab bar, assistant) on the full-screen auth pages. */
export default function HideOnAuth({ children }) {
  const pathname = usePathname() || "";
  if (AUTH_ROUTES.some((r) => pathname.startsWith(r))) return null;
  return children;
}
