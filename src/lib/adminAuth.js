import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export const COOKIE_NAME = "milo_token";

/**
 * adminAuth for the Next.js side: lets /admin load only for a valid admin JWT.
 * The backend checks again on every admin API call (the real protection).
 */
export async function adminAuth(req) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const loginUrl = new URL("/login", req.url);
  loginUrl.searchParams.set("next", req.nextUrl.pathname);

  if (!token) return NextResponse.redirect(loginUrl);
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || "");
    const { payload } = await jwtVerify(token, secret);
    if (payload.typ !== "auth" || payload.role !== "admin") {
      loginUrl.searchParams.set("denied", "1");
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(loginUrl);
  }
}
