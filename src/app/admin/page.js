import { Suspense } from "react";
import AdminView from "@/components/admin/AdminView";

export const metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

// Protected by src/middleware.js (adminAuth) and by the backend on every call.
export default function AdminPage() {
  return (
    <Suspense>
      <AdminView />
    </Suspense>
  );
}
