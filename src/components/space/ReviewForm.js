"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormMessage from "@/components/ui/FormMessage";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";

export default function ReviewForm({ spaceId, isOwner }) {
  const { user, signIn, addReview, requireVerified } = useApp();
  const toast = useToast();
  const [stars, setStars] = useState("5");
  const [words, setWords] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  if (isOwner) return null;
  if (!user || !user.verified) {
    return (
      <div className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-display text-title-md">Parked here?</p>
          <p className="text-body-sm text-text-muted">{user ? "Verify your email to rate this space." : "Sign in to rate this space and help other drivers."}</p>
        </div>
        <Button variant="outline" onClick={() => (user ? requireVerified() : signIn())}>{user ? "Verify email" : "Sign in to review"}</Button>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (words.trim().length < 3) return setMsg({ text: "Add a few words.", type: "bad" });
    setBusy(true);
    try {
      await addReview({ space: spaceId, stars: Number(stars), words: words.trim() });
      setWords("");
      setMsg(null);
      toast("Review added. Thank you!");
    } catch (err) {
      setMsg({ text: err.message, type: "bad" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="card p-5 flex flex-col gap-4">
      <p className="font-display text-title-md">Write a review</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Field label="Rating">
          <select className="input" value={stars} onChange={(e) => setStars(e.target.value)}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? "star" : "stars"}</option>)}
          </select>
        </Field>
        <Field label="Your review" className="sm:col-span-2">
          <input className="input" value={words} maxLength={1000} onChange={(e) => setWords(e.target.value)} placeholder="Entry, lighting, the owner…" />
        </Field>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="dark" type="submit" disabled={busy}>Post review</Button>
        <span className="text-body-sm text-text-muted">Posted as {user.name}</span>
      </div>
      <FormMessage message={msg} />
    </form>
  );
}
