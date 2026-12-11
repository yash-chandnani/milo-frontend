/**
 * The only place the frontend talks to the backend.
 * All calls go to /api/* on this Next.js app, which proxies to Express.
 */

export class ApiError extends Error {
  constructor(message, status, code, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

async function request(path, { method = "GET", body, form } = {}) {
  const init = { method, credentials: "same-origin", headers: {} };
  if (form) init.body = form;
  else if (body !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  let res;
  try {
    res = await fetch(`/api${path}`, init);
  } catch {
    throw new ApiError("You're offline or the server is not reachable.", 0, "NETWORK");
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const e = data?.error || {};
    throw new ApiError(e.message || "Something went wrong. Try again.", res.status, e.code, e.fields);
  }
  return data;
}

const get = (p) => request(p);
const post = (p, body) => request(p, { method: "POST", body });
const patch = (p, body) => request(p, { method: "PATCH", body });
const del = (p) => request(p, { method: "DELETE" });

// Auth
export const me = () => get("/auth/me").then((d) => d.user).catch((e) => (e.status === 401 ? null : Promise.reject(e)));
export const register = (data) => post("/auth/register", data).then((d) => d.user);
export const login = (data) => post("/auth/login", data).then((d) => d.user);
export const logout = () => post("/auth/logout");
export const verifyEmail = (data) => post("/auth/verify-email", data).then((d) => d.user);
export const resendCode = (email) => post("/auth/resend-code", { email });
export const forgotPassword = (data) => post("/auth/forgot-password", data);
export const resetPassword = (data) => post("/auth/reset-password", data).then((d) => d.user);
export const googleSignIn = (credential) => post("/auth/google", { credential }).then((d) => d.user);
export const authOptions = () => get("/auth/options");
export const myStats = () => get("/me/stats");

// Public data
export const getSpaces = () => get("/spaces");
export const getSpace = (id) => get(`/spaces/${id}`);
export const getReviews = () => get("/reviews");

// Signed-in data
export const getSaved = () => get("/saved");
export const getEnquiries = () => get("/enquiries");
export const getSubmissions = () => get("/submissions");
export const addReview = (data) => post("/reviews", data);
export const addSaved = (data) => post("/saved", data);
export const removeSaved = (spaceId) => del(`/saved/${spaceId}`);
export const addEnquiry = (data) => post("/enquiries", data);
export const addSubmission = (data) => post("/submissions", data);

// Owner side
export const owner = {
  enquiries: () => get("/owner/enquiries"),
  setStatus: (id, status) => patch(`/owner/enquiries/${id}`, { status }),
  chat: (id) => post(`/owner/enquiries/${id}/chat`),
};

export function uploadPhoto(file) {
  const form = new FormData();
  form.append("file", file);
  return request("/uploads", { method: "POST", form });
}

// Chat
export const chat = {
  list: () => get("/chat/conversations"),
  start: (spaceId) => post("/chat/conversations", { spaceId }),
  get: (id) => get(`/chat/conversations/${id}`),
  messages: (id, before) => get(`/chat/conversations/${id}/messages${before ? `?before=${encodeURIComponent(before)}` : ""}`),
  send: (id, body) => post(`/chat/conversations/${id}/messages`, { body }),
  read: (id) => post(`/chat/conversations/${id}/read`),
  unread: () => get("/chat/unread").then((d) => d.count),
  typing: (id) => post(`/chat/conversations/${id}/typing`),
  realtime: () => get("/chat/realtime"),
};

// AI assistant
export const askAssistant = (data) => post("/ai/search", data);

// Admin
const qs = (params = {}) => {
  const s = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== "")).toString();
  return s ? `?${s}` : "";
};
export const admin = {
  stats: () => get("/admin/stats"),
  submissions: (p) => get(`/admin/submissions${qs(p)}`),
  approve: (id, data) => post(`/admin/submissions/${id}/approve`, data),
  setSubmission: (id, data) => patch(`/admin/submissions/${id}`, data),
  enquiries: (p) => get(`/admin/enquiries${qs(p)}`),
  setEnquiry: (id, data) => patch(`/admin/enquiries/${id}`, data),
  spaces: (p) => get(`/admin/spaces${qs(p)}`),
  setSpace: (id, data) => patch(`/admin/spaces/${id}`, data), // active, verified, details
  deleteSpace: (id) => del(`/admin/spaces/${id}`),
  users: (p) => get(`/admin/users${qs(p)}`),
  setUser: (id, data) => patch(`/admin/users/${id}`, data),
  conversations: (p) => get(`/admin/conversations${qs(p)}`),
  messages: (id) => get(`/admin/conversations/${id}/messages`),
  send: (id, body) => post(`/admin/conversations/${id}/messages`, { body }),
  setConversation: (id, data) => patch(`/admin/conversations/${id}`, data),
};
