import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";

export default function CtaBand() {
  return (
    <section className="bg-lime text-on-lime">
      <div className="wrap py-14 lg:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <SectionLabel tone="dark">List your space</SectionLabel>
          <h2 className="font-display text-headline-sm md:text-headline-lg">Your empty bay is someone&apos;s perfect park.</h2>
          <p className="text-body-md">Turn your unused parking space into an opportunity. List it free and connect directly with drivers in your neighbourhood.</p>
        </div>
        <Button variant="dark" size="lg" href="/sell" iconRight="arrow_forward">List your space free</Button>
      </div>
    </section>
  );
}
