import { Section } from "@/src/components/layout/section";
import { InfoCard } from "@/src/components/shared/info-card";

export function QuickActions() {
  return (
    <Section title="Ways to Support" description="Get involved in the way that fits you best.">
      <div className="grid gap-6 md:grid-cols-3">
        <InfoCard
          title="Volunteer"
          description="Join upcoming service opportunities and help us build real programs for children."
        />
        <InfoCard
          title="Partner"
          description="Work with us as a nonprofit, school, or company to expand our reach and impact."
        />
        <InfoCard
          title="Donate"
          description="Support the growth of service programs and make it possible for us to serve more children."
        />
      </div>
    </Section>
  );
}