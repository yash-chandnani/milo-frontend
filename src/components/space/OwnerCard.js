import Icon from "@/components/ui/Icon";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";
import { initials, replyText } from "@/lib/format";

export default function OwnerCard({ space, rating, onChat, canChat, chatting }) {
  return (
    <div className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <span className="w-12 h-12 rounded-full bg-ink text-white grid place-items-center font-display font-bold shrink-0">{initials(space.host)}</span>
      <div className="flex-1 min-w-0">
        <p className="label-mono text-text-muted">Space owner</p>
        <p className="font-display text-title-md">{space.host}</p>
        <p className="text-body-sm text-text-muted">
          {replyText(space.ownerReplyMinutes)}
          {rating.count ? ` · ${rating.avg.toFixed(1)} ★ (${rating.count} ${rating.count === 1 ? "driver" : "drivers"})` : ""}
        </p>
      </div>
      <div className="flex sm:flex-col items-start sm:items-end gap-2">
        {space.verified ? <Tag icon="verified">Verified bay</Tag> : null}
        {canChat ? (
          <Button variant="outline" size="sm" icon="chat" onClick={onChat} disabled={chatting}>
            {chatting ? "Opening…" : "Chat with owner"}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function ReplyHint() {
  return (
    <p className="text-body-sm text-text-muted inline-flex items-center gap-1">
      <Icon name="lock" className="text-[16px]" /> Your number is shared only with this owner.
    </p>
  );
}
