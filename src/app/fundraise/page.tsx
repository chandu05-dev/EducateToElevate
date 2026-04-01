import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { fundraisingIdeas } from "@/src/data/fundraising";
import { InfoCard } from "@/src/components/shared/info-card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fundraise",
};

export default function FundraisePage() {
  return (
    <>
      <PageHero
        eyebrow="Fundraise"
        title="Help raise funds to support our programs"
        description="Fundraising helps make service programs possible while also creating ways for volunteers to contribute time, effort, and leadership."
      />

      <Section title="Ways volunteers can fundraise">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {fundraisingIdeas.map((idea) => (
            <InfoCard
              key={idea}
              title={idea}
              description="This can be developed into a structured fundraising pathway with volunteer participation and measurable goals."
            />
          ))}
        </div>
      </Section>

      <Section title="Volunteer hours and community impact">
        <div className="space-y-6 text-base leading-8 text-slate-600">
          <p>
            Fundraising can also serve as a way for volunteers to earn service
            hours while helping the nonprofit grow sustainably.
          </p>
          <p>
            Over time, this page can include campaign kits, goals, downloadable
            resources, and examples of successful fundraisers.
          </p>
        </div>
      </Section>
    </>
  );
}