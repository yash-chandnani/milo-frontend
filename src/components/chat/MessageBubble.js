import Icon from "@/components/ui/Icon";
import { timeText } from "@/lib/format";

export default function MessageBubble({ message, mine, showRead }) {
  const admin = message.senderRole === "admin";
  const cls = admin
    ? "self-center bg-ink text-white"
    : mine
      ? "self-end bg-lime text-on-lime"
      : "self-start bg-surface-card border border-outline";
  return (
    <div className={`max-w-[80%] rounded-md px-3.5 py-2.5 ${cls}`}>
      {admin ? <p className="label-mono text-lime mb-0.5">Milo</p> : null}
      <p className="text-body-md whitespace-pre-wrap [overflow-wrap:anywhere]">{message.body}</p>
      <p className={`mt-1 font-mono text-[10px] flex items-center gap-1 justify-end ${admin ? "text-text-soft" : "text-text-muted"}`}>
        {timeText(message.createdAt)}
        {mine && showRead ? <Icon name={message.readAt ? "done_all" : "done"} className="text-[14px]" /> : null}
      </p>
    </div>
  );
}
