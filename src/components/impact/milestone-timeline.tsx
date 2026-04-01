import { milestones } from "@/src/data/impact";
import { Timeline } from "@/src/components/shared/timeline";

export function MilestoneTimeline() {
  return <Timeline items={milestones} />;
}