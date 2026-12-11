/**
 * Proxy: browser → /api/* (Next.js) → BACKEND_URL/api/* (Express).
 * Adds the secret x-api-key on the server, so the key never reaches the browser,
 * and keeps the auth cookie on the frontend's own domain.
 */
export const dynamic = "force-dynamic";

const BACKEND = (process.env.BACKEND_URL || "http://localhost:4000").replace(/\/$/, "");
const API_KEY = process.env.API_KEY || "";
const PASS_REQ = ["content-type", "cookie", "accept", "authorization", "user-agent"];
const DROP_RES = ["content-encoding", "content-length", "transfer-encoding", "connection", "set-cookie", "keep-alive"];

async function proxy(req, { params }) {
  const { path = [] } = await params;
  const url = new URL(req.url);
  const target = `${BACKEND}/api/${path.map(encodeURIComponent).join("/")}${url.search}`;

  const headers = new Headers();
  PASS_REQ.forEach((h) => {
    const v = req.headers.get(h);
    if (v) headers.set(h, v);
  });
  headers.set("x-api-key", API_KEY);
  // Real visitor IP (Vercel sets x-forwarded-for / x-real-ip); the backend trusts it only with the API key.
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (ip) headers.set("x-client-ip", ip);

  const init = { method: req.method, headers, redirect: "manual", cache: "no-store" };
  if (!["GET", "HEAD"].includes(req.method)) {
    init.body = req.body;
    init.duplex = "half";
  }

  let res;
  try {
    res = await fetch(target, init);
  } catch {
    return Response.json(
      { error: { code: "BACKEND_DOWN", message: "The server is not reachable. Try again soon." } },
      { status: 502 }
    );
  }

  const out = new Headers();
  res.headers.forEach((v, k) => {
    if (!DROP_RES.includes(k)) out.set(k, v);
  });
  res.headers.getSetCookie().forEach((c) => out.append("set-cookie", c));
  return new Response(res.status === 204 ? null : res.body, { status: res.status, headers: out });
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };
