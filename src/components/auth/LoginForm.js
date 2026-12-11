"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import FormMessage from "@/components/ui/FormMessage";
import AuthHeader from "./AuthHeader";
import AuthModeSwitch from "./AuthModeSwitch";
import AuthShell from "./AuthShell";
import GoogleButton from "./GoogleButton";
import IconInput from "./IconInput";
import ListSpaceNote from "./ListSpaceNote";
import SubmitButton from "./SubmitButton";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

export default function LoginForm() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { setUser } = useApp();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(
    params.get("denied")
      ? {
          text: "Sign in with an admin account to open the admin panel.",
          type: "bad",
        }
      : null,
  );
  const onToken = useCallback((t) => setCaptchaToken(t), []);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password)
      return setMsg({ text: "Enter your email and password.", type: "bad" });
    if (captchaEnabled && !captchaToken)
      return setMsg({
        text: "Complete the check that you're human.",
        type: "bad",
      });
    setBusy(true);
    setMsg(null);
    try {
      const user = await api.login({ email, password, captchaToken });
      setUser(user);
      if (!user.verified) {
        await api.resendCode(user.email).catch(() => {});
        router.push(
          `/verify?email=${encodeURIComponent(user.email)}&next=${encodeURIComponent(next)}`,
        );
        return;
      }
      toast(`Signed in as ${user.name}.`);
      router.push(user.role === "admin" && next === "/" ? "/admin" : next);
      router.refresh();
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
      setCaptchaReset((n) => n + 1);
      setCaptchaToken("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell>
      <AuthModeSwitch mode="signin" next={next} />
      <AuthHeader
        title="Welcome back"
        subtitle="Sign in to manage your saved bays, EV enquiries or listed spaces."
      />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <IconInput
          label="Email"
          icon="alternate_email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <IconInput
          label="Password"
          icon="lock"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          action={
            <Link
              href="/forgot-password"
              className="text-body-sm text-text-muted hover:text-ink underline"
            >
              Forgot password?
            </Link>
          }
        />
        <Turnstile onToken={onToken} resetKey={captchaReset} />
        <SubmitButton busy={busy} busyText="Signing in…">
          Sign In
        </SubmitButton>
        <FormMessage message={msg} />
      </form>
      <GoogleButton next={next} />
      <ListSpaceNote />
    </AuthShell>
  );
}
