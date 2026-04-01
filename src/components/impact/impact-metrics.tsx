import { impactMetrics } from "@/src/data/impact";
import { StatCard } from "@/src/components/shared/stat-card";

export function ImpactMetrics() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {impactMetrics.map((metric) => (
        <StatCard key={metric.label} label={metric.label} value={metric.value} />
      ))}
    </div>
  );
}