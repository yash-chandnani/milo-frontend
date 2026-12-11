import { initials, timeText } from "@/lib/format";

export default function ConversationList({ conversations, activeId, userId, onSelect }) {
  if (!conversations.length) {
    return (
      <div className="p-6">
        <p className="font-display text-title-md">No chats yet.</p>
        <p className="text-body-sm text-text-muted mt-1">Open a space and tap “Chat with owner” to start one.</p>
      </div>
    );
  }
  return (
    <ul>
      {conversations.map((c) => {
        const iAmBuyer = c.buyerId === userId;
        const other = iAmBuyer ? c.sellerName : c.buyerName;
        const on = c.id === activeId;
        return (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onSelect(c.id)}
              className={`w-full text-left px-4 py-3.5 border-b border-outline flex gap-3 transition-colors duration-state ${on ? "bg-ink text-white" : "hover:bg-surface"}`}
            >
              <span className={`w-10 h-10 rounded-full grid place-items-center font-display text-[13px] font-bold shrink-0 ${on ? "bg-lime text-on-lime" : "bg-surface border border-outline"}`}>
                {initials(other)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex justify-between gap-2">
                  <strong className="font-display text-[15px] truncate">{other}</strong>
                  <span className={`font-mono text-[10px] ${on ? "text-text-soft" : "text-text-muted"}`}>{timeText(c.lastMessageAt)}</span>
                </span>
                <span className={`block label-mono truncate ${on ? "text-lime" : "text-text-muted"}`}>{iAmBuyer ? "Owner" : "Driver"} · {c.spaceTitle}</span>
                <span className="flex justify-between gap-2 text-body-sm">
                  <span className="truncate">{c.lastMessage || "No messages yet"}</span>
                  {c.unread ? <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-lime text-on-lime font-mono text-[11px] font-bold grid place-items-center">{c.unread}</span> : null}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
