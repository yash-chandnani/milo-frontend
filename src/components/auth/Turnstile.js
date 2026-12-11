"use client";

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadScript() {
  if (window.turnstile) return Promise.resolve();
  if (!window.__turnstileLoading) {
    window.__turnstileLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SRC; s.async = true; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return window.__turnstileLoading;
}

/** Cloudflare Turnstile CAPTCHA. Renders nothing when no site key is set. */
export default function Turnstile({ onToken, resetKey }) {
  const box = useRef(null);
  const widget = useRef(null);
  useEffect(() => {
    if (!SITE_KEY) return;
    let gone = false;
    loadScript().then(() => {
      if (gone || !box.current) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        callback: (t) => onToken(t),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    });
    return () => {
      gone = true;
      if (widget.current != null) window.turnstile?.remove(widget.current);
    };
  }, [onToken, resetKey]);
  if (!SITE_KEY) return null;
  return <div ref={box} className="min-h-[65px]" />;
}

export const captchaEnabled = Boolean(SITE_KEY);
