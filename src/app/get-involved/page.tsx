import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { VolunteerOptions } from "@/src/components/get-involved/volunteer-options";
import { DivisionSteps } from "@/src/components/get-involved/division-steps";
import { GoogleFormEmbed } from "@/src/components/shared/google-form-embed";
import { siteConfig } from "@/src/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Involved",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Volunteer, lead, and help us grow"
        description="There are multiple ways to get involved, from volunteering in programs to starting a school division and helping build the mission locally."
      />

      <Section
        title="Ways to get involved"
        description="Choose a role that fits your interests, skills, and availability."
      >
        <VolunteerOptions />
      </Section>

      <Section title="Volunteer sign-up">
        <GoogleFormEmbed
          title="Volunteer Form"
          formUrl={siteConfig.volunteerFormUrl}
        />
      </Section>

      <Section title="Start a school division">
        <div className="grid gap-10 lg:grid-cols-2">
          <DivisionSteps />
          <GoogleFormEmbed
            title="School Division Form"
            formUrl={siteConfig.divisionFormUrl}
          />
        </div>
      </Section>
    </>
  );
}