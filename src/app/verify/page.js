import { Suspense } from "react";
import VerifyForm from "@/components/auth/VerifyForm";

export const metadata = { title: "Verify your email" };

export default function Page() {
  return (
    <Suspense>
      <VerifyForm />
    </Suspense>
  );
}
