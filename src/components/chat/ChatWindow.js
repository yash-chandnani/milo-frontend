"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import MessageBubble from "./MessageBubble";
import { useRealtime } from "@/context/RealtimeContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";

const merge = (rows, more) => {
  const map = new Map(rows.map((r) => [r.id, r]));
  more.forEach((m) => map.set(m.id, { ...map.get(m.id), ...m }));
  return [...map.values()].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  );
};

export default function ChatWindow({ conversation, user, onMessage, onBack }) {
  const { mode, pollMs, subscribe } = useRealtime();
  const toast = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(null);
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);
  const typingTimer = useRef(null);
  const lastTyping = useRef(0);
  const msgsRef = useRef([]);
  const id = conversation.id;
  useEffect(() => {
    msgsRef.current = messages;
  }, [messages]);

  const markRead = useCallback(() => api.chat.read(id).catch(() => {}), [id]);

  // History + polling fallback
  useEffect(() => {
    let alive = true;
    const load = () =>
      api.chat.messages(id).then((rows) => {
        if (!alive) return;
        const prev = msgsRef.current;
        const fresh = rows.filter(
          (r) => !prev.some((p) => p.id === r.id) && r.senderId !== user.id,
        );
        setMessages((cur) => merge(cur, rows));
        if (prev.length && fresh.length) {
          markRead();
          onMessage?.(fresh[fresh.length - 1]);
        }
      });
    setLoading(true);
    setMessages([]);
    load()
      .catch((err) => toast(err.message))
      .finally(() => alive && setLoading(false));
    markRead();
    let timer;
    if (mode === "poll")
      timer = setInterval(
        () => document.visibilityState === "visible" && load().catch(() => {}),
        pollMs,
      );
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [id, mode, pollMs, user.id, markRead, onMessage, toast]);

  // Live events (Pusher)
  useEffect(() => {
    if (mode !== "pusher") return;
    const ch = `private-conv-${id}`;
    const offs = [
      subscribe(ch, "message:new", (m) => {
        setMessages((rows) => merge(rows, [m]));
        onMessage?.(m);
        if (m.senderId !== user.id) markRead();
        setTyping(null);
      }),
      subscribe(ch, "typing", (t) => {
        if (t.userId === user.id) return;
        setTyping(t.name);
        clearTimeout(typingTimer.current);
        typingTimer.current = setTimeout(() => setTyping(null), 3500);
      }),
      subscribe(ch, "message:read", (r) => {
        if (r.userId === user.id) return;
        setMessages((rows) =>
          rows.map((m) =>
            m.senderId === user.id && !m.readAt
              ? { ...m, readAt: new Date().toISOString() }
              : m,
          ),
        );
      }),
    ];
    return () => offs.forEach((off) => off());
  }, [mode, id, subscribe, user.id, onMessage, markRead]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, typing]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;
    setSending(true);
    try {
      const m = await api.chat.send(id, body);
      setMessages((rows) => merge(rows, [m]));
      onMessage?.(m);
      setText("");
    } catch (err) {
      toast(err.message);
    } finally {
      setSending(false);
    }
  };

  const onType = (e) => {
    setText(e.target.value);
    if (mode === "pusher" && Date.now() - lastTyping.current > 3000) {
      lastTyping.current = Date.now();
      api.chat.typing(id).catch(() => {});
    }
  };

  const iAmBuyer = conversation.buyerId === user.id;
  const other = iAmBuyer ? conversation.sellerName : conversation.buyerName;

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-outline bg-surface-card">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to chats"
          className="lg:hidden w-9 h-9 rounded border border-outline grid place-items-center"
        >
          <Icon name="arrow_back" className="text-[20px]" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="font-display text-title-md truncate">{other}</p>
          <p className="label-mono text-text-muted truncate">
            {iAmBuyer ? "Owner" : "Driver"} ·{" "}
            <Link
              href={`/space/${conversation.spaceId}`}
              className="hover:underline"
            >
              {conversation.spaceTitle}
            </Link>
          </p>
        </div>
        <span
          className={`label-mono inline-flex items-center gap-1.5 ${mode === "pusher" ? "text-lime-dark" : "text-text-muted"}`}
        >
          <span
            className={`w-2 h-2 rounded-full ${mode === "pusher" ? "bg-lime" : "bg-text-soft"}`}
          />{" "}
          {mode === "pusher" ? "Live" : "Auto-refresh"}
        </span>
      </div>

      <div
        ref={listRef}
        aria-live="polite"
        className="flex-1 min-h-0 overflow-y-auto bg-surface px-4 py-4 flex flex-col gap-2"
      >
        {loading ? (
          <p className="label-mono text-text-muted text-center py-4">
            Loading messages…
          </p>
        ) : null}
        {!loading && !messages.length ? (
          <p className="label-mono text-text-muted text-center py-4">
            Say hello and ask about timing, the spot and the price.
          </p>
        ) : null}
        {messages.map((m) => (
          <MessageBubble
            key={m.id}
            message={m}
            mine={m.senderId === user.id}
            showRead
          />
        ))}
        {typing ? (
          <p className="label-mono text-text-muted">{typing} is typing…</p>
        ) : null}
      </div>

      {conversation.blocked ? (
        <p className="px-4 py-3 bg-ink text-lime label-mono">
          Milo closed this chat. Contact us if you need help.
        </p>
      ) : (
        <form
          onSubmit={send}
          className="flex items-end gap-2 p-3 border-t border-outline bg-surface-card"
        >
          <textarea
            rows={1}
            maxLength={2000}
            value={text}
            onChange={onType}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) send(e);
            }}
            placeholder="Write a message"
            aria-label="Message"
            className="input resize-none max-h-32 py-2.5"
          />
          <button
            type="submit"
            disabled={sending || !text.trim()}
            aria-label="Send"
            className="w-11 h-11 shrink-0 rounded bg-lime text-on-lime grid place-items-center hover:bg-lime-dark disabled:opacity-50"
          >
            <Icon name="send" className="text-[20px]" />
          </button>
        </form>
      )}
      <p className="px-4 pb-3 pt-1 text-[12px] text-text-muted bg-surface-card">
        Keep payment details off chat until you meet. Milo never asks for
        payment.
      </p>
    </div>
  );
}
