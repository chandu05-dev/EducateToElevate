import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { InfoCard } from "@/src/components/shared/info-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plan of Action",
};

export default function PlanOfActionPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan of Action"
        title="How we plan to grow and serve"
        description="This page is meant to build trust by showing how the nonprofit plans to grow, use support responsibly, and help children in need."
      />

      <Section title="Our Approach">
        <div className="grid gap-6 md:grid-cols-3">
          <InfoCard
            title="Build trust first"
            description="We want to be transparent about our goals, how we operate, and how support will be used."
          />
          <InfoCard
            title="Grow through volunteers"
            description="Volunteers are central to building and sustaining our service programs."
          />
          <InfoCard
            title="Expand with purpose"
            description="As support grows, we will carefully expand our reach and strengthen our programs."
          />
        </div>
      </Section>

      <Section title="How support helps">
        <div className="space-y-6 text-base leading-8 text-slate-600">
          <p>
            Donations and volunteer time will help us launch and sustain programs
            that directly support children. We want every contribution to connect
            to a real and meaningful outcome.
          </p>
          <p>
            As this organization develops, this page can evolve to include clearer
            funding breakdowns, program goals, implementation plans, and progress
            updates for donors, volunteers, and partners.
          </p>
        </div>
      </Section>
    </>
  );
}