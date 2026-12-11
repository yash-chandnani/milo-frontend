"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Divider from "./Divider";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";

const GIS_SRC = "https://accounts.google.com/gsi/client";

function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!window.__gisLoading) {
    window.__gisLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = GIS_SRC;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return window.__gisLoading;
}

/**
 * "Continue with Google". Hidden until the backend has GOOGLE_CLIENT_ID.
 * Uses Google's official button; the ID token is verified by the backend.
 */
export default function GoogleButton({ next = "/", text = "continue_with" }) {
  const box = useRef(null);
  const router = useRouter();
  const toast = useToast();
  const { setUser } = useApp();
  const [clientId, setClientId] = useState(null);

  useEffect(() => {
    api.authOptions().then((o) => o.google && setClientId(o.googleClientId)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!clientId) return;
    let gone = false;
    loadGis()
      .then(() => {
        if (gone || !box.current) return;
        window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: "popup",
          callback: async ({ credential }) => {
            try {
              const user = await api.googleSignIn(credential);
              setUser(user);
              toast(`Signed in as ${user.name}.`);
              router.push(user.role === "admin" && next === "/" ? "/admin" : next);
              router.refresh();
            } catch (err) {
              toast(err.message);
            }
          },
        });
        window.google.accounts.id.renderButton(box.current, {
          theme: "outline", size: "large", text, shape: "rectangular", logo_alignment: "center",
          width: Math.min(box.current.offsetWidth || 360, 400),
        });
      })
      .catch(() => {});
    return () => { gone = true; };
  }, [clientId, next, router, setUser, text, toast]);

  if (!clientId) return null;
  return (
    <>
      <Divider />
      <div ref={box} className="w-full flex justify-center min-h-[44px]" />
    </>
  );
}
