import SectionLabel from "@/components/ui/SectionLabel";

const POINTS = ["Free to search and free to list.", "Owners set their own price and hours.", "Reviews from drivers who parked there."];

export default function About() {
  return (
    <section id="about" className="py-14 lg:py-20 scroll-mt-16">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-2">
          <SectionLabel>About Milo</SectionLabel>
          <h2 className="font-display text-headline-sm md:text-headline-lg">A neighbourhood<br />parking network.</h2>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-4">
          <p className="text-body-lg">Ahmedabad has spare bays and drivers circling the block. Milo puts them in touch.</p>
          <p className="text-body-md text-text-muted">
            Residential societies, bungalows and commercial plazas list unused garages, basements, driveways and EV sockets.
            Drivers browse openly and message the owner directly. No booking fee, no commission, and no account needed to explore.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
            {POINTS.map((p, i) => (
              <div key={p} className="border-t border-ink pt-3">
                <p className="font-mono text-label-sm text-text-muted">0{i + 1}</p>
                <p className="text-body-md mt-1">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
