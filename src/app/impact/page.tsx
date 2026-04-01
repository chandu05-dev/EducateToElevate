import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { ImpactMetrics } from "@/src/components/impact/impact-metrics";
import { StoriesPlaceholder } from "@/src/components/impact/stories-placeholder";
import { MilestoneTimeline } from "@/src/components/impact/milestone-timeline";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impact",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Tracking the difference we make"
        description="As the nonprofit grows, this page will show how much has been donated, how programs have helped, and what has been accomplished over time."
      />

      <Section title="What we plan to track">
        <ImpactMetrics />
      </Section>

      <Section title="Stories from the community">
        <StoriesPlaceholder />
      </Section>

      <Section title="Our timeline">
        <MilestoneTimeline />
      </Section>
    </>
  );
}