"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as api from "@/services/api";
import { useToast } from "./ToastContext";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [spaces, setSpaces] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [saved, setSaved] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [user, setUser] = useState(null);

  // Public data + current session
  useEffect(() => {
    let alive = true;
    Promise.all([api.getSpaces(), api.getReviews()])
      .then(([sp, rv]) => {
        if (!alive) return;
        setSpaces(sp);
        setReviews(rv);
      })
      .catch(() => toast("The spaces could not load. Refresh the page."))
      .finally(() => alive && setLoading(false));
    api
      .me()
      .then((u) => alive && setUser(u))
      .catch(() => {})
      .finally(() => alive && setAuthReady(true));
    return () => {
      alive = false;
    };
  }, [toast]);

  const loadPersonal = useCallback(async () => {
    if (!user) {
      setSaved([]);
      setEnquiries([]);
      setSubmissions([]);
      return;
    }
    const [sv, eq, sb] = await Promise.all([
      api.getSaved().catch(() => []),
      api.getEnquiries().catch(() => []),
      api.getSubmissions().catch(() => []),
    ]);
    setSaved(sv);
    setEnquiries(eq);
    setSubmissions(sb);
  }, [user]);

  useEffect(() => {
    loadPersonal();
  }, [loadPersonal]);

  const reloadSpaces = useCallback(async () => {
    const [sp, rv] = await Promise.all([api.getSpaces(), api.getReviews()]);
    setSpaces(sp);
    setReviews(rv);
  }, []);

  /** Sends the visitor to the sign-in page and back here afterwards. */
  const signIn = useCallback(() => {
    router.push(`/login?next=${encodeURIComponent(pathname || "/")}`);
  }, [router, pathname]);

  /** Guards actions that need a verified account. Returns true when allowed. */
  const requireVerified = useCallback(
    (message = "Sign in to continue.") => {
      if (!user) {
        toast(message);
        signIn();
        return false;
      }
      if (!user.verified) {
        toast("Verify your email first.");
        router.push(`/verify?email=${encodeURIComponent(user.email)}&next=${encodeURIComponent(pathname || "/")}`);
        return false;
      }
      return true;
    },
    [user, toast, signIn, router, pathname]
  );

  const signOut = useCallback(async () => {
    await api.logout().catch(() => {});
    setUser(null);
    toast("Signed out.");
    if (["/admin", "/messages", "/account"].some((p) => pathname?.startsWith(p))) router.push("/");
  }, [toast, pathname, router]);

  const spaceById = useCallback((id) => spaces.find((s) => s.id === id), [spaces]);
  const isSaved = useCallback((id) => saved.some((r) => r.space === id), [saved]);

  const saveSpace = useCallback(async (id) => {
    const row = await api.addSaved({ space: id });
    setSaved((rows) => [...rows.filter((r) => r.space !== id), row]);
    return row;
  }, []);

  const unsaveSpace = useCallback(async (id) => {
    await api.removeSaved(id);
    setSaved((rows) => rows.filter((r) => r.space !== id));
  }, []);

  /** Bookmark toggle used on cards and the space page. */
  const toggleSave = useCallback(
    async (id) => {
      if (!user) {
        toast("Sign in to save bays.");
        signIn();
        return;
      }
      try {
        if (saved.some((r) => r.space === id)) {
          await unsaveSpace(id);
          toast("Removed from saved bays.");
        } else {
          await saveSpace(id);
          toast("Saved to your bays.");
        }
      } catch (err) {
        toast(err.message);
      }
    },
    [user, saved, saveSpace, unsaveSpace, toast, signIn]
  );

  const addReview = useCallback(async (record) => {
    const row = await api.addReview(record);
    setReviews((rows) => [row, ...rows]);
    return row;
  }, []);

  const addEnquiry = useCallback(
    async (record) => {
      const row = await api.addEnquiry(record);
      if (user) setEnquiries((rows) => [row, ...rows]);
      return row;
    },
    [user]
  );

  const addSubmission = useCallback(async (record, file) => {
    const data = { ...record };
    if (file) {
      const uploaded = await api.uploadPhoto(file);
      data.photo = uploaded.url;
    }
    const row = await api.addSubmission(data);
    setSubmissions((rows) => [row, ...rows]);
    return row;
  }, []);

  const value = useMemo(
    () => ({
      loading, authReady, spaces, reviews, saved, enquiries, submissions, user, setUser,
      signIn, signOut, requireVerified, spaceById, isSaved, saveSpace, unsaveSpace, toggleSave, addReview, addEnquiry, addSubmission,
      reloadSpaces, loadPersonal,
    }),
    [loading, authReady, spaces, reviews, saved, enquiries, submissions, user,
     signIn, signOut, requireVerified, spaceById, isSaved, saveSpace, unsaveSpace, toggleSave, addReview, addEnquiry, addSubmission,
     reloadSpaces, loadPersonal]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
