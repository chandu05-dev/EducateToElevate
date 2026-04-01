import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { InfoCard } from "@/src/components/shared/info-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Who we are and what we believe"
        description="We are building a nonprofit centered on supporting children through service, education, compassion, and volunteer-driven community impact."
      />

      <Section title="Our Goal">
        <div className="grid gap-8 lg:grid-cols-2">
          <p className="text-base leading-8 text-slate-600">
            As a new nonprofit, our initial focus is to clearly communicate what
            we stand for and why this work matters. We want to create meaningful
            opportunities to support children through thoughtful programs and
            lasting community involvement.
          </p>
          <p className="text-base leading-8 text-slate-600">
            Over time, as the organization grows, this page can expand to include
            our full story, our team, and the people whose support makes this
            work possible.
          </p>
        </div>
      </Section>

      <Section title="Our Beliefs">
        <div className="grid gap-6 md:grid-cols-3">
          <InfoCard
            title="Every child deserves support"
            description="We believe children should have access to encouragement, resources, and communities that help them thrive."
          />
          <InfoCard
            title="Service creates change"
            description="Volunteer efforts and community action can lead to meaningful and long-lasting impact."
          />
          <InfoCard
            title="Growth should be intentional"
            description="We want to build this nonprofit with transparency, trust, and care as we expand."
          />
        </div>
      </Section>
    </>
  );
}