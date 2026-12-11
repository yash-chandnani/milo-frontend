import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AuthBrandPanel from "./AuthBrandPanel";

/** Full-screen split layout for sign-in, sign-up, verify and reset. */
export default function AuthShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <AuthBrandPanel />
      <div className="lg:w-[52%] flex flex-col justify-between gap-6 p-6 sm:p-10 lg:p-12 bg-surface">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-label-lg text-text-muted hover:text-ink transition-colors duration-state">
            <Icon name="arrow_back" className="text-[18px]" /> Back to Home
          </Link>
          <Link href="/explore" className="label-mono text-text-muted hover:text-ink transition-colors duration-state text-right">
            Browse bays without account →
          </Link>
        </div>
        <div className="my-auto py-4 sm:py-8 flex justify-center">
          <div className="w-full max-w-md bg-surface-card border border-ink rounded-lg p-6 sm:p-8 flex flex-col gap-6 shadow-card">{children}</div>
        </div>
        <p className="label-mono text-text-muted text-center lg:text-left">Protected by Milo · Zero spam guarantee</p>
      </div>
    </div>
  );
}
