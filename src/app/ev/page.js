import { Suspense } from "react";
import BrowseView from "@/components/browse/BrowseView";

export const metadata = { title: "EV charging" };

export default function Page() {
  return (
    <Suspense>
      <BrowseView key="ev" mode="ev" />
    </Suspense>
  );
}
