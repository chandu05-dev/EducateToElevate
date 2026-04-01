import { Section } from "@/src/components/layout/section";
import { programs } from "@/src/data/programs";
import { InfoCard } from "@/src/components/shared/info-card";

export function FeaturedPrograms() {
  return (
    <Section
      title="Featured Programs"
      description="Our programs are designed to create meaningful support for children while giving volunteers practical ways to contribute."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {programs.map((program) => (
          <InfoCard
            key={program.title}
            title={program.title}
            description={program.description}
          />
        ))}
      </div>
    </Section>
  );
}