// Server-only helper (used in server components, never in the browser).
const BACKEND = (process.env.BACKEND_URL || "http://localhost:4000").replace(/\/$/, "");

export async function backendGet(path) {
  try {
    const res = await fetch(`${BACKEND}/api${path}`, {
      headers: { "x-api-key": process.env.API_KEY || "" },
      next: { revalidate: 60 },
    });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}
