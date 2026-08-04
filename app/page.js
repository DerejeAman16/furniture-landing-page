import { AshleyShowcase } from "@/components/AshleyShowcase";
import { CollectionAccordion } from "@/components/CollectionAccordion";
import { Hero } from "@/components/Hero";
import { LuxuryGrid } from "@/components/LuxuryGrid";
import { PartnershipBanner } from "@/components/PartnershipBanner";
import { ScrollStory } from "@/components/ScrollStory";
import { ShowroomCallout } from "@/components/ShowroomCallout";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnershipBanner />
      <CollectionAccordion />
      <AshleyShowcase />
      <ScrollStory />
      <LuxuryGrid />
      <Testimonials />
      <ShowroomCallout />
    </>
  );
}
