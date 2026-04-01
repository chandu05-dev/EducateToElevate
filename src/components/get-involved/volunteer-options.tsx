import { InfoCard } from "@/src/components/shared/info-card";

export function VolunteerOptions() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <InfoCard
        title="Program Support"
        description="Help run programs, organize events, and contribute directly to service efforts."
      />
      <InfoCard
        title="Fundraising Support"
        description="Assist with campaigns, donation drives, and community-led fundraising efforts."
      />
      <InfoCard
        title="School Leadership"
        description="Start a division at your school and help grow the mission in your local community."
      />
    </div>
  );
}