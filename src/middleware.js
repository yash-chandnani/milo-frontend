import { adminAuth } from "@/lib/adminAuth";

export function middleware(req) {
  return adminAuth(req);
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
