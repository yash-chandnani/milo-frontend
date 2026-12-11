"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Spinner from "@/components/ui/Spinner";
import StatusBadge from "@/components/ui/StatusBadge";
import MessageBubble from "@/components/chat/MessageBubble";
import AdminRow from "./AdminRow";
import useAdminData, { useAction } from "./useAdminData";
import { admin } from "@/services/api";
import { useRealtime } from "@/context/RealtimeContext";
import { useToast } from "@/context/ToastContext";
import { timeText } from "@/lib/format";

function Thread({ conv, onChanged }) {
  const toast = useToast();
  const { mode, subscribe } = useRealtime();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    const load = () => admin.messages(conv.id).then(setMessages).catch((e) => toast(e.message));
    load();
    if (mode === "pusher") {
      return subscribe("private-admins", "admin:message", ({ conversationId, message }) => {
        if (conversationId === conv.id) setMessages((rows) => (rows.some((r) => r.id === message.id) ? rows : [...rows, message]));
      });
    }
    const t = setInterval(load, 6000);
    return () => clearInterval(t);
  }, [conv.id, mode, subscribe, toast]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [messages.length]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const m = await admin.send(conv.id, text.trim());
      setMessages((rows) => (rows.some((r) => r.id === m.id) ? rows : [...rows, m]));
      setText("");
      onChanged();
    } catch (err) {
      toast(err.message);
    }
  };

  return (
    <div className="mt-3 rounded-md border border-ink overflow-hidden flex flex-col h-[380px]">
      <div ref={listRef} className="flex-1 overflow-y-auto bg-surface p-3 flex flex-col gap-2">
        {!messages.length ? <p className="label-mono text-text-muted text-center">No messages yet.</p> : null}
        {messages.map((m) => <MessageBubble key={m.id} message={m} mine={m.senderRole === "admin"} />)}
      </div>
      <form onSubmit={send} className="flex gap-2 p-2 border-t border-outline bg-surface-card">
        <input value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} placeholder="Message both sides as Milo" className="input py-2" />
        <button type="submit" aria-label="Send" className="w-10 h-10 rounded bg-lime text-on-lime grid place-items-center shrink-0"><Icon name="send" className="text-[20px]" /></button>
      </form>
    </div>
  );
}

export default function ChatsTab() {
  const { data, loading, reload } = useAdminData(() => admin.conversations());
  const act = useAction(reload);
  const [openId, setOpenId] = useState(null);
  if (loading && !data) return <Spinner />;
  if (data && !data.length) return <EmptyState icon="chat" title="No chats yet." text="Chats between drivers and owners appear here." />;
  return data.map((c) => (
    <AdminRow
      key={c.id}
      aside={
        <>
          <StatusBadge status={c.blocked ? "Closed" : "Live"} />
          <span className="font-mono text-[11px] text-text-muted">{c.messages} msgs · {timeText(c.lastMessageAt)}</span>
          <Button variant="outline" size="sm" onClick={() => setOpenId(openId === c.id ? null : c.id)}>{openId === c.id ? "Hide" : "Read"}</Button>
          <Button variant="outline" size="sm" onClick={() => act(() => admin.setConversation(c.id, { blocked: !c.blocked }), c.blocked ? "Chat reopened." : "Chat closed.")}>
            {c.blocked ? "Reopen" : "Close chat"}
          </Button>
        </>
      }
    >
      <h3 className="font-display text-title-md">{c.spaceTitle}</h3>
      <p className="font-mono text-[12px] uppercase tracking-wide">Driver: {c.buyerName} ({c.buyerEmail}) · Owner: {c.sellerName} ({c.sellerEmail})</p>
      <p className="text-body-sm text-text-muted">{c.lastMessage || "No messages yet."}</p>
      {openId === c.id ? <Thread conv={c} onChanged={reload} /> : null}
    </AdminRow>
  ));
}
