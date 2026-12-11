import { Suspense } from "react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import WorkspaceView from "@/components/workspace/WorkspaceView";

export const metadata = { title: "My Workspace" };

export default function WorkspacePage() {
  return (
    <div className="wrap py-10 lg:py-12 pb-24 flex flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <SectionLabel>Driver & host hub · Ahmedabad</SectionLabel>
          <h1 className="font-display text-headline-sm md:text-headline-lg">My Workspace</h1>
        </div>
        <Button href="/explore" icon="search">Find a Spot</Button>
      </div>
      <Suspense>
        <WorkspaceView />
      </Suspense>
    </div>
  );
}
