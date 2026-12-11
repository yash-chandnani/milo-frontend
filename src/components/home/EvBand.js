import Image from "next/image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SectionLabel from "@/components/ui/SectionLabel";

const POINTS = [
  ["ev_station", "Type 2, CCS2 & CHAdeMO", "Verified connector specs"],
  ["bolt", "AC & DC fast charging", "7.4 kW up to 60 kW"],
  ["schedule", "Listed availability", "Owner-updated bay hours"],
  ["payments", "Clear ₹/kWh pricing", "Pay the owner directly"],
];

export default function EvBand() {
  return (
    <section id="ev-charging" className="bg-lime-light py-14 lg:py-20 border-b border-outline">
      <div className="wrap grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-ink">
          <Image
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1100&q=80"
            alt="An electric car plugged into a charging point"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5">
          <SectionLabel>EV charging</SectionLabel>
          <h2 className="font-display text-headline-sm md:text-headline-lg">Charge while you<br />shop, work or eat.</h2>
          <p className="text-body-md text-text-muted max-w-lg">
            Find AC and DC charging points across Ahmedabad, check the connector and power, and plan your stop around real availability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {POINTS.map(([icon, title, sub]) => (
              <div key={title} className="card p-4 flex gap-3">
                <Icon name={icon} className="text-[22px]" />
                <div>
                  <p className="text-label-lg">{title}</p>
                  <p className="text-body-sm text-text-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div><Button href="/ev" icon="bolt">Find a charger</Button></div>
        </div>
      </div>
    </section>
  );
}
