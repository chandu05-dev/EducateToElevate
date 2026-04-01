import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { InfoCard } from "@/src/components/shared/info-card";
import { GoogleFormEmbed } from "@/src/components/shared/google-form-embed";
import { siteConfig } from "@/src/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners",
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Partner with us to expand impact"
        description="We welcome collaboration with nonprofits, companies, schools, and community groups that want to support children and strengthen service programs."
      />

      <Section title="Who can partner with us">
        <div className="grid gap-6 md:grid-cols-3">
          <InfoCard
            title="Nonprofits"
            description="Work together on shared goals, joint efforts, and outreach that supports children and families."
          />
          <InfoCard
            title="Companies"
            description="Support through sponsorships, employee volunteering, fundraising, or direct program support."
          />
          <InfoCard
            title="Schools & Communities"
            description="Help create local engagement, student leadership, and long-term support systems."
          />
        </div>
      </Section>

      <Section title="Partnership interest form">
        <GoogleFormEmbed
          title="Partner Form"
          formUrl={siteConfig.partnerFormUrl}
        />
      </Section>
    </>
  );
}