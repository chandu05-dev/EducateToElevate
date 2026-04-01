import { Section } from "@/src/components/layout/section";

export function MissionPreview() {
  return (
    <Section
      title="Our Mission"
      description="We want to build a nonprofit that supports children through thoughtful service programs, community action, and long-term educational uplift."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <p className="text-base leading-8 text-slate-600">
          As a new nonprofit, our focus is on building trust, showing clear intent,
          and creating opportunities for volunteers and donors to take part in
          something meaningful.
        </p>
        <p className="text-base leading-8 text-slate-600">
          Over time, this website will grow to include stories, program outcomes,
          volunteer impact, and the people helping make this mission possible.
        </p>
      </div>
    </Section>
  );
}