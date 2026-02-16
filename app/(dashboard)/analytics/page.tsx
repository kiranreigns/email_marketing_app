import { AnalyticsSectionClient } from "@/features/analytics/analytics-section-client";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Analytics
        </h1>
        <p className="mt-1 text-muted-foreground">
          Open rates, click rates, and campaign performance
        </p>
      </div>
      <AnalyticsSectionClient />
    </div>
  );
}
