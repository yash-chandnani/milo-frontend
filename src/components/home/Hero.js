import Image from "next/image";
import SearchCard from "./SearchCard";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Hero() {
  return (
    <section className="bg-ink text-white border-b border-ink-muted">
      <div className="wrap py-10 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6 animate-fade-up">
          <SectionLabel dot tone="lime">Parking + EV charging · Ahmedabad</SectionLabel>
          <h1 className="font-display text-display-sm md:text-display-lg text-balance">
            Find your spot. <span className="text-lime">Plug into</span> convenience.
          </h1>
          <p className="text-body-lg text-text-soft max-w-prose text-pretty">
            Park for the hour. Charge for the road ahead. Discover spaces around you and talk to the owner directly.
          </p>
          <SearchCard />
          <p className="font-mono text-body-sm text-text-soft">No commission · Owners reply directly · Free for everyone</p>
        </div>
        <div className="lg:col-span-5 hidden sm:block">
          <div className="rounded-lg overflow-hidden border border-ink-muted bg-ink-soft">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=1200&q=80"
                alt="A modern covered parking garage with wide bays"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="p-4 border-t border-ink-muted flex items-center justify-between gap-3">
              <span className="label-mono text-lime">Covered · 24/7 · EV Ready</span>
              <span className="font-mono text-body-sm text-text-soft">0% Commission</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
