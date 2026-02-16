import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  mockDashboardStats,
  mockCampaigns,
} from "@/lib/mock-data";
import { Users, Mail, TrendingUp, MousePointer, Plus, Send } from "lucide-react";
import { DashboardChartsClient } from "@/features/dashboard/dashboard-charts-client";

const statCards = [
  {
    title: "Total subscribers",
    value: mockDashboardStats.totalSubscribers.toLocaleString(),
    icon: Users,
    href: "/lists",
  },
  {
    title: "Campaigns sent",
    value: mockDashboardStats.totalCampaigns.toString(),
    icon: Mail,
    href: "/campaigns",
  },
  {
    title: "Avg. open rate",
    value: `${mockDashboardStats.avgOpenRate}%`,
    icon: TrendingUp,
    href: "/analytics",
  },
  {
    title: "Avg. click rate",
    value: `${mockDashboardStats.avgClickRate}%`,
    icon: MousePointer,
    href: "/analytics",
  },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, "default" | "secondary" | "success" | "outline"> = {
    sent: "success",
    scheduled: "secondary",
    draft: "outline",
    sending: "default",
  };
  return <Badge variant={map[status] ?? "outline"}>{status}</Badge>;
}

export default function DashboardPage() {
  const recentCampaigns = mockCampaigns.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your email marketing performance
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="size-4 text-muted-foreground" aria-hidden />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Charts (client-only to avoid Recharts SSR issues) */}
      <DashboardChartsClient />

      {/* Quick actions + Recent campaigns */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Get started quickly</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start gap-2" asChild>
              <Link href="/campaigns?new=1">
                <Plus className="size-4" aria-hidden />
                New campaign
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" asChild>
              <Link href="/lists">
                <Users className="size-4" aria-hidden />
                Manage lists
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2" asChild>
              <Link href="/accounts">
                <Mail className="size-4" aria-hidden />
                Connect account
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent campaigns</CardTitle>
              <CardDescription>Your latest email campaigns</CardDescription>
            </div>
            <Button size="sm" asChild>
              <Link href="/campaigns">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentCampaigns.map((c) => (
                <li
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{c.subject}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={c.status} />
                    {c.status === "sent" && (
                      <span className="text-sm text-muted-foreground">
                        {c.openRate}% open
                      </span>
                    )}
                    <Button variant="ghost" size="icon-sm" asChild>
                      <Link href={`/campaigns/${c.id}`} aria-label={`View ${c.name}`}>
                        <Send className="size-4" aria-hidden />
                      </Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
