import { Suspense } from "react";
import MessagesView from "@/components/chat/MessagesView";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <div className="wrap py-8 lg:py-10 pb-24 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <SectionLabel>Messages</SectionLabel>
        <h1 className="font-display text-headline-sm md:text-headline-lg">Talk to the owner directly.</h1>
      </div>
      <Suspense>
        <MessagesView />
      </Suspense>
    </div>
  );
}
