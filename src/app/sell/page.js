import SellWizard from "@/components/sell/SellWizard";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata = { title: "List your space" };

export default function SellPage() {
  return (
    <div className="wrap py-10 lg:py-14 pb-24 flex flex-col gap-8">
      <div className="flex flex-col gap-3 max-w-2xl">
        <SectionLabel>Free for owners · 0% commission</SectionLabel>
        <h1 className="font-display text-headline-sm md:text-headline-lg">List your parking bay or EV socket in three steps.</h1>
        <p className="text-body-md text-text-muted">Set your own rate and hours. Drivers in your Ahmedabad neighbourhood contact you directly.</p>
      </div>
      <SellWizard />
    </div>
  );
}
