"use client";

import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FormMessage from "@/components/ui/FormMessage";
import Icon from "@/components/ui/Icon";
import AuthHeader from "./AuthHeader";
import AuthModeSwitch from "./AuthModeSwitch";
import AuthShell from "./AuthShell";
import GoogleButton from "./GoogleButton";
import IconInput from "./IconInput";
import ListSpaceNote from "./ListSpaceNote";
import SubmitButton from "./SubmitButton";
import Turnstile, { captchaEnabled } from "./Turnstile";
import { useApp } from "@/context/AppContext";
import { safeNext } from "@/lib/safeNext";
import * as api from "@/services/api";

const ROLES = [
  { key: "driver", icon: "directions_car", label: "Driver / EV" },
  { key: "host", icon: "garage_home", label: "Space Host" },
];

// Same rules as the backend so people see problems before sending.
function checkLocal({ name, email, password }) {
  const n = name.trim().replace(/\s+/g, " ");
  if (n.length < 2 || !/^[\p{L}][\p{L}\p{M} .'-]*$/u.test(n)) return "Use letters only in your name.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Enter a valid email address.";
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Password needs 8+ characters with letters and numbers.";
  return null;
}

export default function RegisterForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { setUser } = useApp();
  const askedNext = safeNext(params.get("next"));
  const [role, setRole] = useState("driver");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const onToken = useCallback((t) => setCaptchaToken(t), []);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  // Hosts go straight to listing their space after verifying
  const next = askedNext === "/" && role === "host" ? "/sell" : askedNext;

  const submit = async (e) => {
    e.preventDefault();
    const local = checkLocal(form);
    if (local) return setMsg({ text: local, type: "bad" });
    if (captchaEnabled && !captchaToken) return setMsg({ text: "Complete the check that you're human.", type: "bad" });
    setBusy(true);
    setMsg(null);
    try {
      const user = await api.register({ ...form, captchaToken });
      setUser(user);
      router.push(`/verify?email=${encodeURIComponent(user.email)}&next=${encodeURIComponent(next)}`);
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
      setCaptchaReset((n) => n + 1);
      setCaptchaToken("");
      setBusy(false);
    }
  };

  return (
    <AuthShell>
      <AuthModeSwitch mode="signup" next={askedNext} />
      <AuthHeader title="Create your account" subtitle="Save favourite EV chargers, enquire with hosts, or list your driveway." />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4 animate-panel-enter">
        <div className="flex flex-col gap-1.5">
          <span className="label-mono text-text-muted">I am joining as</span>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Joining as">
            {ROLES.map((r) => (
              <button
                key={r.key}
                type="button"
                role="radio"
                aria-checked={role === r.key}
                onClick={() => setRole(r.key)}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded border text-label-lg transition-all duration-state ${
                  role === r.key ? "border-ink bg-lime-light text-ink" : "border-outline bg-surface text-text-muted hover:border-ink"
                }`}
              >
                <Icon name={r.icon} className="text-[18px]" /> {r.label}
              </button>
            ))}
          </div>
        </div>
        <IconInput label="Full name" icon="person" autoComplete="name" maxLength={50} value={form.name} onChange={set("name")} placeholder="Aarav Patel" />
        <IconInput label="Email" icon="alternate_email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
        <IconInput label="Mobile number (optional)" icon="call" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98XXX XXXXX" />
        <IconInput label="Password" icon="lock" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} placeholder="8+ letters and numbers" />
        <p className="text-body-sm text-text-muted">We email you a 6-digit code. Temporary email addresses aren&apos;t accepted.</p>
        <Turnstile onToken={onToken} resetKey={captchaReset} />
        <SubmitButton busy={busy} busyText="Creating account…">Create Account</SubmitButton>
        <FormMessage message={msg} />
      </form>
      <GoogleButton next={next} text="signup_with" />
      <ListSpaceNote />
    </AuthShell>
  );
}
