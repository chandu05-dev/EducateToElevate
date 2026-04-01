import { PageHero } from "@/src/components/layout/page-hero";
import { Section } from "@/src/components/layout/section";
import { ButtonLink } from "@/src/components/shared/button-link";
import { siteConfig } from "@/src/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Support the programs that help children"
        description="Your donation helps us build service programs, expand volunteer efforts, and create meaningful support for children in need."
      />

      <Section title="Why your donation matters">
        <div className="space-y-6 text-base leading-8 text-slate-600">
          <p>
            Donations help create the foundation needed for service programs,
            outreach efforts, care initiatives, and future program development.
          </p>
          <p>
            As the nonprofit grows, this page can expand to include campaign
            goals, transparent giving breakdowns, and recurring donation options.
          </p>
        </div>

        <div className="mt-8">
          <ButtonLink href={siteConfig.donationUrl}>Donate Now</ButtonLink>
        </div>
      </Section>
    </>
  );
}