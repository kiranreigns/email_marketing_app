"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockCampaigns, mockLists } from "@/lib/mock-data";
import { Plus, Send, Calendar, FileText, Mail } from "lucide-react";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, "default" | "secondary" | "success" | "outline"> = {
    sent: "success",
    scheduled: "secondary",
    draft: "outline",
    sending: "default",
  };
  return <Badge variant={map[status] ?? "outline"}>{status}</Badge>;
}

export function CampaignsSection() {
  const [template, setTemplate] = useState<string>("");
  const campaigns = mockCampaigns;

  return (
    <div className="space-y-6">
      {/* Campaign builder UI */}
      <Card>
        <CardHeader>
          <CardTitle>New campaign</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Template</label>
                <Select value={template} onValueChange={setTemplate}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blank">Blank</SelectItem>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                    <SelectItem value="promo">Promotion</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">List</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select list" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockLists.map((l) => (
                      <SelectItem key={l.id} value={l.id}>
                        {l.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild>
                <Link href="/campaigns/new">
                  <Plus className="size-4 mr-2" aria-hidden />
                  Create campaign
                </Link>
              </Button>
              <Button variant="outline" disabled>
                <Calendar className="size-4 mr-2" aria-hidden />
                Schedule
              </Button>
            </div>
        </CardContent>
      </Card>

      {/* Campaign list */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="sent">Sent</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <div className="rounded-xl border bg-card">
            <ul className="divide-y">
              {campaigns.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/campaigns/${c.id}`}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                        <Mail className="size-5 text-muted-foreground" aria-hidden />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{c.name}</p>
                        <p className="text-sm text-muted-foreground">{c.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={c.status} />
                      {c.status === "sent" && (
                        <span className="text-sm text-muted-foreground">
                          {c.openRate}% open · {c.clickRate}% click
                        </span>
                      )}
                      <Button variant="ghost" size="icon-sm" asChild>
                        <span>
                          <Send className="size-4" aria-hidden />
                        </span>
                      </Button>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
        <TabsContent value="sent" className="mt-4">
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <FileText className="mx-auto size-12" aria-hidden />
            <p className="mt-2">Filter: Sent campaigns</p>
          </div>
        </TabsContent>
        <TabsContent value="draft" className="mt-4">
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <FileText className="mx-auto size-12" aria-hidden />
            <p className="mt-2">Filter: Drafts</p>
          </div>
        </TabsContent>
        <TabsContent value="scheduled" className="mt-4">
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <Calendar className="mx-auto size-12" aria-hidden />
            <p className="mt-2">Filter: Scheduled</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
