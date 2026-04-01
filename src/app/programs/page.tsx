import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { ProgramCard } from "@/src/components/programs/program-card";
import { programs } from "@/src/data/programs";
import { EmptyState } from "@/src/components/shared/empty-state";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Service programs built to support children"
        description="Our programs are designed to create practical opportunities for volunteers to make a difference while helping children in meaningful ways."
      />

      <Section title="Current Program Ideas">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard
              key={program.title}
              title={program.title}
              description={program.description}
            />
          ))}
        </div>
      </Section>

      <Section title="Why participate">
        <div className="space-y-6 text-base leading-8 text-slate-600">
          <p>
            Participating in a service program gives volunteers a direct way to
            contribute to the mission. It also helps us create organized,
            repeatable efforts that can grow over time.
          </p>
          <p>
            As the nonprofit expands, additional programs and detailed program
            pages can be added here.
          </p>
        </div>
      </Section>

      <Section>
        <EmptyState
          title="More programs coming soon"
          description="As the organization grows, this page can expand with more service offerings, calendars, volunteer roles, and outcome tracking."
        />
      </Section>
    </>
  );
}