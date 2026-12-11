"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Spinner from "@/components/ui/Spinner";
import Tag from "@/components/ui/Tag";
import EnquiryCard from "./EnquiryCard";
import Gallery from "./Gallery";
import InfoTile from "./InfoTile";
import OwnerCard from "./OwnerCard";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import SaveButton from "./SaveButton";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import * as api from "@/services/api";
import { byNewest, chargeTag, freeText, isEv, money, photoUrl, ratingFor, reviewsFor, unitText } from "@/lib/format";

const EXTRA = {
  ev: ["https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&q=80", "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80"],
  parking: ["https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=900&q=80", "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80"],
};

export default function SpaceDetail({ id }) {
  const { loading, spaceById, reviews, user, requireVerified } = useApp();
  const toast = useToast();
  const router = useRouter();
  const [details, setDetails] = useState(null);
  const [chatting, setChatting] = useState(false);
  const enquiryRef = useRef(null);
  const nameRef = useRef(null);

  // The list gives the basics instantly; the detail call adds owner reply time.
  useEffect(() => {
    api.getSpace(id).then(setDetails).catch(() => setDetails(false));
  }, [id]);

  const base = spaceById(id);
  const space = details ? { ...base, ...details } : base;

  if (!space && (loading || details === null)) return <div className="wrap py-16"><Spinner label="Loading space" /></div>;
  if (!space) {
    return (
      <div className="wrap py-16">
        <EmptyState icon="wrong_location" title="This space is not here." text="It may have been removed. Browse other spaces in Ahmedabad." href="/explore" linkLabel="Find parking" />
      </div>
    );
  }

  const ev = isEv(space);
  const rating = ratingFor(reviews, id);
  const list = byNewest(reviewsFor(reviews, id));
  const isOwner = user && space.ownerId === user.id;
  const main = photoUrl(space.photo, space.kind);
  const images = [main, ...EXTRA[ev ? "ev" : "parking"].filter((u) => u !== main)];
  const access = [space.features?.includes("Covered") || space.features?.includes("Basement") ? "Covered" : "Open air", space.hours === "24/7" ? "24/7 access" : space.hours].filter(Boolean).join(" · ");

  const chat = async () => {
    if (!requireVerified("Sign in to chat with the owner.")) return;
    setChatting(true);
    try {
      const conv = await api.chat.start(id);
      router.push(`/messages?c=${conv.id}`);
    } catch (err) {
      toast(err.message);
      setChatting(false);
    }
  };
  const scrollToForm = () => {
    enquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 400);
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: space.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); toast("Link copied."); }
    } catch { /* cancelled */ }
  };

  return (
    <div className="wrap py-6 lg:py-10 pb-32 lg:pb-16 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <Link href={ev ? "/ev" : "/explore"} className="inline-flex items-center gap-1 text-label-lg hover:underline">
          <Icon name="arrow_back" className="text-[20px]" /> Back to {ev ? "EV charging" : "Find Parking"}
        </Link>
        <div className="flex items-center gap-2">
          <span className="label-mono text-text-muted hidden sm:inline">{space.area} · Ahmedabad</span>
          <button type="button" onClick={share} aria-label="Share" className="w-9 h-9 grid place-items-center rounded-full border border-outline bg-surface-card hover:border-ink">
            <Icon name="ios_share" className="text-[18px]" />
          </button>
          <SaveButton spaceId={space.id} />
        </div>
      </div>

      <Gallery space={space} images={images} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {chargeTag(space) ? <Tag icon="bolt">{chargeTag(space)}</Tag> : null}
              {access ? <Tag tone="white">{access}</Tag> : null}
              {space.verified ? <Tag tone="dark" icon="verified">Verified</Tag> : null}
            </div>
            <h1 className="font-display text-headline-sm md:text-headline-lg">{space.title}</h1>
            <p className="text-body-md text-text-muted">
              {[space.spaceType, space.address].filter(Boolean).join(" · ")} · {freeText(space)}
            </p>
            {space.landmark ? (
              <p className="text-body-sm text-text-muted inline-flex items-center gap-1"><Icon name="signpost" className="text-[18px]" /> {space.landmark}</p>
            ) : null}
          </div>
          <hr className="border-outline" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <InfoTile label={ev ? "Charging rate" : "Parking rate"} value={`₹${money(space.price)}${unitText(space)}`} />
            <InfoTile label={ev ? "Power" : "EV charging"} value={ev ? space.power : space.evRate ? `₹${money(space.evRate)}/kWh` : (space.features || []).includes("EV socket") ? "Socket" : "No"} />
            <InfoTile label="Bay height" value={space.bayHeight} />
            <InfoTile label="Security" value={space.security} />
          </div>

          <OwnerCard space={space} rating={rating} onChat={chat} chatting={chatting} canChat={Boolean(space.ownerId) && !isOwner} />

          <section className="flex flex-col gap-3">
            <h2 className="font-display text-headline-md">About this space</h2>
            <p className="text-body-md text-text-muted whitespace-pre-line">
              {space.description || "The owner hasn't added a description yet. Send an enquiry for the details."}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[...(space.features || []), ...(space.connector || [])].map((f) => (
                <span key={f} className="rounded border border-outline bg-surface-card px-3 py-1.5 text-body-sm">{f}</span>
              ))}
              {space.hours ? <span className="rounded border border-outline bg-surface-card px-3 py-1.5 text-body-sm">Hours: {space.hours}</span> : null}
            </div>
          </section>

          <section id="reviews" className="flex flex-col gap-4">
            <h2 className="font-display text-headline-md">Driver reviews{rating.count ? ` · ${rating.avg.toFixed(1)} ★` : ""}</h2>
            <ReviewList reviews={list} />
            <ReviewForm key={user?.id || "guest"} spaceId={id} isOwner={isOwner} />
          </section>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-20">
          {isOwner ? (
            <div className="rounded-lg border border-ink bg-surface-card p-6 flex flex-col gap-3">
              <p className="label-mono text-text-muted">Your space</p>
              <p className="text-body-md">This is your listing. Enquiries from drivers appear in your workspace.</p>
              <Button variant="dark" href="/workspace?tab=requests" icon="inbox">Open requests</Button>
            </div>
          ) : (
            <EnquiryCard key={user?.id || "guest"} ref={enquiryRef} nameRef={nameRef} space={space} />
          )}
        </div>
      </div>

      {/* Mobile contact bar (sits above the tab bar) */}
      {!isOwner ? (
        <div className="lg:hidden fixed inset-x-0 bottom-[60px] z-30 bg-ink text-white border-t border-ink-muted">
          <div className="wrap py-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-title-md">₹{money(space.price)}{unitText(space)}</p>
              <p className="label-mono text-text-soft">No commission</p>
            </div>
            <Button onClick={scrollToForm}>Contact Owner</Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
