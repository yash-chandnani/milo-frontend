"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormMessage from "@/components/ui/FormMessage";
import AuthHeader from "./AuthHeader";
import AuthShell from "./AuthShell";
import IconInput from "./IconInput";
import SubmitButton from "./SubmitButton";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";

export default function ForgotForm() {
  const router = useRouter();
  const toast = useToast();
  const { setUser } = useApp();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const onToken = useCallback((t) => setCaptchaToken(t), []);

  const run = async (fn) => {
    setBusy(true);
    try { await fn(); } catch (err) { setMsg({ text: err.message, type: "bad" }); } finally { setBusy(false); }
  };
  const sendCode = (e) => {
    e.preventDefault();
    if (captchaEnabled && !captchaToken) return setMsg({ text: "Complete the check that you're human.", type: "bad" });
    run(async () => {
      const r = await api.forgotPassword({ email, captchaToken });
      setMsg({ text: r.message, type: "ok" });
      setStep("reset");
    });
  };
  const reset = (e) => {
    e.preventDefault();
    run(async () => {
      const u = await api.resetPassword({ email, code, password });
      setUser(u);
      toast("Password changed. You're signed in.");
      router.push("/workspace");
    });
  };

  return (
    <AuthShell>
      <AuthHeader
        kicker="Account · Reset"
        title={step === "email" ? "Forgot your password?" : "Choose a new password"}
        subtitle={step === "email" ? "Enter your email and we'll send a code to set a new one." : `Enter the code we sent to ${email}.`}
      />
      {step === "email" ? (
        <form onSubmit={sendCode} noValidate className="flex flex-col gap-4">
          <IconInput label="Email" icon="alternate_email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          <Turnstile onToken={onToken} />
          <SubmitButton busy={busy} busyText="Sending…">Send reset code</SubmitButton>
          <FormMessage message={msg} />
        </form>
      ) : (
        <form onSubmit={reset} noValidate className="flex flex-col gap-4 animate-panel-enter">
          <IconInput label="6-digit code" icon="pin" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
          <IconInput label="New password" icon="lock" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="8+ letters and numbers" />
          <SubmitButton busy={busy} busyText="Saving…">Change password</SubmitButton>
          <FormMessage message={msg} />
        </form>
      )}
      <p className="text-body-sm text-text-muted text-center">
        Remembered it? <Link href="/login" className="text-ink font-medium underline">Back to sign in</Link>
      </p>
    </AuthShell>
  );
}
