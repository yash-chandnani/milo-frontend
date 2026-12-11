import Hero from "@/components/home/Hero";
import FeaturedSpaces from "@/components/home/FeaturedSpaces";
import HowItWorks from "@/components/home/HowItWorks";
import EvBand from "@/components/home/EvBand";
import About from "@/components/home/About";
import CtaBand from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSpaces />
      <HowItWorks />
      <EvBand />
      <About />
      <CtaBand />
    </>
  );
}
