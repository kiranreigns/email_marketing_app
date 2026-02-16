"use client";

import dynamic from "next/dynamic";

export const AnalyticsSectionClient = dynamic(
  () =>
    import("@/features/analytics/analytics-section").then((m) => ({
      default: m.AnalyticsSection,
    })),
  { ssr: false }
);
