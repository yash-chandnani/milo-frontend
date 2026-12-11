"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as api from "@/services/api";
import { useApp } from "./AppContext";
import { useToast } from "./ToastContext";

/**
 * Live updates for chat and notifications.
 * Uses Pusher when the backend has Pusher keys, otherwise falls back to polling.
 */
const RealtimeContext = createContext({ mode: "off", unread: 0, subscribe: () => () => {}, refreshUnread: () => {}, setUnread: () => {} });

export function RealtimeProvider({ children }) {
  const { user } = useApp();
  const toast = useToast();
  const pathname = usePathname();
  const pathRef = useRef(pathname);
  const pusherRef = useRef(null);
  const [mode, setMode] = useState("off");
  const [pollMs, setPollMs] = useState(4000);
  const [unread, setUnread] = useState(0);
  pathRef.current = pathname;

  const refreshUnread = useCallback(() => {
    if (!user?.verified) return setUnread(0);
    api.chat.unread().then(setUnread).catch(() => {});
  }, [user]);

  /** subscribe("private-conv-123", "message:new", fn) → unsubscribe() */
  const subscribe = useCallback((channelName, event, handler) => {
    const p = pusherRef.current;
    if (!p) return () => {};
    const ch = p.channel(channelName) || p.subscribe(channelName);
    ch.bind(event, handler);
    return () => ch.unbind(event, handler);
  }, []);

  useEffect(() => {
    if (!user?.verified) {
      setMode("off");
      setUnread(0);
      return;
    }
    let alive = true;
    let poll;
    refreshUnread();

    api.chat.realtime().then(async (cfg) => {
      if (!alive) return;
      if (cfg.provider === "pusher" && cfg.key) {
        const { default: Pusher } = await import("pusher-js");
        if (!alive) return;
        const p = new Pusher(cfg.key, {
          cluster: cfg.cluster,
          channelAuthorization: { endpoint: "/api/chat/pusher-auth", transport: "ajax" },
        });
        pusherRef.current = p;
        const own = p.subscribe(`private-user-${user.id}`);
        own.bind("notify:new", ({ message }) => {
          if (!pathRef.current?.startsWith("/messages")) {
            setUnread((n) => n + 1);
            toast(`New message from ${message.senderName}`);
          }
        });
        own.bind("enquiry:new", ({ spaceTitle }) => toast(`New enquiry for ${spaceTitle}`));
        own.bind("enquiry:status", ({ status }) => toast(`Your enquiry is now: ${status}`));
        if (user.role === "admin") p.subscribe("private-admins");
        setMode("pusher");
      } else {
        setPollMs(cfg.intervalMs || 4000);
        setMode("poll");
        poll = setInterval(() => {
          if (document.visibilityState === "visible" && !pathRef.current?.startsWith("/messages")) refreshUnread();
        }, 20000);
      }
    }).catch(() => setMode("poll"));

    return () => {
      alive = false;
      clearInterval(poll);
      pusherRef.current?.disconnect();
      pusherRef.current = null;
    };
  }, [user, toast, refreshUnread]);

  return (
    <RealtimeContext.Provider value={{ mode, pollMs, unread, setUnread, refreshUnread, subscribe }}>
      {children}
    </RealtimeContext.Provider>
  );
}

export const useRealtime = () => useContext(RealtimeContext);
