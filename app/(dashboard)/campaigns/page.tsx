import { CampaignsSection } from "@/features/campaigns/campaigns-section";

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Campaigns
          </h1>
          <p className="mt-1 text-muted-foreground">
            Create, schedule, and send email campaigns
          </p>
        </div>
      </div>
      <CampaignsSection />
    </div>
  );
}
