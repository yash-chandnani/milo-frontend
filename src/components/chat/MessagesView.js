"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import { useApp } from "@/context/AppContext";
import { useRealtime } from "@/context/RealtimeContext";
import * as api from "@/services/api";

export default function MessagesView() {
  const { user, authReady, signIn, requireVerified } = useApp();
  const { mode, subscribe, refreshUnread, setUnread } = useRealtime();
  const params = useSearchParams();
  const router = useRouter();
  const activeId = params.get("c");
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    if (!user?.verified) return;
    api.chat.list().then(setConversations).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  useEffect(() => { load(); setUnread(0); }, [load, setUnread]);

  // Refresh the list when a message arrives anywhere
  useEffect(() => {
    if (!user?.verified) return;
    if (mode === "pusher") return subscribe(`private-user-${user.id}`, "notify:new", load);
    const t = setInterval(() => document.visibilityState === "visible" && load(), 10000);
    return () => clearInterval(t);
  }, [mode, subscribe, user, load]);

  // A chat that was just created may not be in the list yet
  useEffect(() => {
    if (!activeId || !user?.verified || conversations.some((c) => c.id === activeId)) return;
    api.chat.get(activeId).then((c) => setConversations((rows) => [c, ...rows.filter((r) => r.id !== c.id)])).catch(() => {});
  }, [activeId, conversations, user]);

  const select = (id) => {
    router.push(`/messages?c=${id}`);
    setConversations((rows) => rows.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
    refreshUnread();
  };
  const onMessage = useCallback((m) => {
    setConversations((rows) =>
      rows.map((c) => (c.id === m.conversationId ? { ...c, lastMessage: m.body, lastMessageAt: m.createdAt } : c))
        .sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt))
    );
  }, []);

  if (!authReady) return <Spinner />;
  if (!user) return <EmptyState icon="chat" title="Sign in to see your messages." text="Chat directly with space owners and drivers." action={<Button onClick={signIn}>Sign in</Button>} />;
  if (!user.verified) return <EmptyState icon="mark_email_unread" title="Verify your email to chat." text="Only verified accounts can message each other." action={<Button onClick={() => requireVerified()}>Verify email</Button>} />;

  const active = conversations.find((c) => c.id === activeId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] rounded-lg border border-ink overflow-hidden bg-surface-card h-[calc(100dvh-220px)] min-h-[480px]">
      <aside className={`border-r border-outline overflow-y-auto ${active ? "hidden lg:block" : ""}`}>
        {loading ? <Spinner label="Loading chats" /> : <ConversationList conversations={conversations} activeId={activeId} userId={user.id} onSelect={select} />}
      </aside>
      <section className={`min-w-0 min-h-0 ${active ? "" : "hidden lg:flex"} flex-col`}>
        {active ? (
          <ChatWindow key={active.id} conversation={active} user={user} onMessage={onMessage} onBack={() => router.push("/messages")} />
        ) : (
          <div className="h-full grid place-items-center p-8 text-center">
            <div>
              <p className="font-display text-title-md">Pick a chat</p>
              <p className="text-body-sm text-text-muted">Your conversations with owners and drivers appear on the left.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
