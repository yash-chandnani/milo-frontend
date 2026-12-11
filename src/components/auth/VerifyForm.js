"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FormMessage from "@/components/ui/FormMessage";
import AuthHeader from "./AuthHeader";
import AuthShell from "./AuthShell";
import IconInput from "./IconInput";
import SubmitButton from "./SubmitButton";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

export default function VerifyForm() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { user, setUser } = useApp();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState(params.get("email") || user?.email || "");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (code.length !== 6) return setMsg({ text: "Enter the 6-digit code.", type: "bad" });
    setBusy(true);
    setMsg(null);
    try {
      const u = await api.verifyEmail({ email, code });
      setUser(u);
      toast("Email verified. Welcome to Milo!");
      router.push(next);
      router.refresh();
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
      setBusy(false);
    }
  };
  const resend = async () => {
    try {
      await api.resendCode(email);
      setMsg({ text: "A new code is on its way. Check your inbox and spam folder.", type: "ok" });
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    }
  };

  return (
    <AuthShell>
      <AuthHeader kicker="Account · Verify" title="Check your inbox" subtitle="We sent a 6-digit code to your email. It expires in 10 minutes." />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <IconInput label="Email" icon="alternate_email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="flex flex-col gap-1.5">
          <span className="label-mono text-text-muted">6-digit code</span>
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="••••••"
            className="w-full rounded border border-outline bg-surface px-3.5 py-3 font-mono text-[22px] tracking-[0.5em] text-center focus:border-ink focus:ring-1 focus:ring-ink"
          />
        </label>
        <SubmitButton busy={busy} busyText="Checking…" disabled={code.length !== 6}>Verify email</SubmitButton>
        <FormMessage message={msg} />
        <button type="button" onClick={resend} className="text-body-sm text-text-muted hover:text-ink underline self-center">
          Didn&apos;t get it? Send a new code
        </button>
      </form>
    </AuthShell>
  );
}
