import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SectionLabel from "@/components/ui/SectionLabel";

function StepCard({ n, icon, title, text, dark = false, children }) {
  return (
    <li className={`rounded-md border p-6 flex flex-col gap-4 ${dark ? "bg-ink text-white border-ink" : "bg-surface-card border-outline"}`}>
      <div className="flex items-start justify-between">
        <span className={`font-display text-[44px] leading-none font-bold tabular ${dark ? "text-lime" : ""}`}>{n}</span>
        <span className={`w-10 h-10 rounded grid place-items-center ${dark ? "bg-lime text-on-lime" : "bg-ink text-lime"}`}>
          <Icon name={icon} className="text-[20px]" />
        </span>
      </div>
      <h3 className="font-display text-title-md">{title}</h3>
      <p className={`text-body-sm ${dark ? "text-text-soft" : "text-text-muted"}`}>{text}</p>
      <div className="mt-auto pt-2">{children}</div>
    </li>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-14 lg:py-20 border-b border-outline scroll-mt-16">
      <div className="wrap flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-text-soft/60">
          <div className="flex flex-col gap-2">
            <SectionLabel dot>How it works</SectionLabel>
            <h2 className="font-display text-headline-sm md:text-headline-lg">Three steps.<br />No middleman fees.</h2>
          </div>
          <p className="text-body-md text-text-muted max-w-md">
            Milo connects you with the owner. You agree the details together, and nothing is taken from either side.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <StepCard n="01" icon="search" title="Search your area" text="Enter a neighbourhood and choose parking or EV charging. Filter by price, amenities and access.">
            <div className="rounded border border-outline bg-surface p-3 flex flex-col gap-2">
              <div className="rounded bg-surface-card px-3 py-2 flex items-center gap-2 text-body-sm">
                <Icon name="search" className="text-[18px] text-lime-dark" /> Prahladnagar
              </div>
              <div className="flex gap-1.5">
                {["Covered", "EV", "< ₹60"].map((t) => (
                  <span key={t} className="font-mono text-[11px] border border-outline bg-surface-card rounded px-2 py-1">{t}</span>
                ))}
              </div>
            </div>
          </StepCard>
          <StepCard n="02" icon="chat" dark title="Check and contact" text="See the price, free spots, photos and what other drivers say. Message the owner in one minute.">
            <div className="rounded border border-ink-muted bg-ink-soft p-3 flex flex-col gap-2">
              <div className="flex justify-between text-body-sm"><span>Office bay · Corporate Rd</span><strong className="font-mono">₹55/hr</strong></div>
              <p className="font-mono text-[11px] text-text-soft flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime" /> 9 of 20 free · ★ 4.8</p>
              <span className="rounded bg-lime text-on-lime text-center text-body-sm font-semibold py-2">Send enquiry</span>
            </div>
          </StepCard>
          <StepCard n="03" icon="handshake" title="Meet the owner" text="The owner replies directly. Agree the time and the spot between you, then park or plug in.">
            <div className="rounded border border-outline bg-surface p-3 flex flex-col gap-2 text-body-sm">
              <span className="self-start rounded bg-surface-card border border-outline px-3 py-2">Bay 2 is free from 6 PM. Gate code on arrival.</span>
              <span className="self-end rounded bg-ink text-white px-3 py-2 inline-flex items-center gap-1">Perfect, see you then <Icon name="check" className="text-[16px] text-lime" /></span>
            </div>
          </StepCard>
        </ol>
        <div><Button variant="dark" href="/explore" iconRight="arrow_forward">Find a spot</Button></div>
      </div>
    </section>
  );
}
