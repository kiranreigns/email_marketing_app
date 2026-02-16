"use client";

import dynamic from "next/dynamic";

export const DashboardChartsClient = dynamic(
  () =>
    import("@/features/dashboard/dashboard-charts").then((m) => ({
      default: m.DashboardCharts,
    })),
  { ssr: false }
);
