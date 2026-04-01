import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { GoogleFormEmbed } from "@/src/components/shared/google-form-embed";
import { siteConfig } from "@/src/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fundraiser Ideas",
};

export default function FundraiserIdeasPage() {
  return (
    <>
      <PageHero
        eyebrow="Fundraiser Ideas"
        title="Share new ideas for how we can grow"
        description="We are always looking for thoughtful and creative ways to raise funds so we can better support children through our programs."
      />

      <Section title="Submit an idea">
        <GoogleFormEmbed
          title="Fundraiser Ideas Form"
          formUrl={siteConfig.fundraiserIdeaFormUrl}
        />
      </Section>
    </>
  );
}