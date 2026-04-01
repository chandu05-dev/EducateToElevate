import { Hero } from "@/src/components/home/hero";
import { MissionPreview } from "@/src/components/home/mission-preview";
import { QuickActions } from "@/src/components/home/quick-actions";
import { FeaturedPrograms } from "@/src/components/home/featured-programs";
import { Section } from "@/src/components/layout/section";
import { CtaCard } from "@/src/components/shared/cta-card";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionPreview />
      <FeaturedPrograms />
      <QuickActions />
      <Section>
        <CtaCard
          title="Help us build meaningful impact"
          description="Whether you want to volunteer, donate, start a school division, or partner with us, there is a place for you in this mission."
          href="/get-involved"
          buttonText="Join Us"
        />
      </Section>
    </>
  );
}