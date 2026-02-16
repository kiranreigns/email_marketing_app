"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockEmailAccounts } from "@/lib/mock-data";
import { CheckCircle, AlertCircle, Clock, Plus, Mail } from "lucide-react";

function StatusIcon({ status, verified }: { status: string; verified: boolean }) {
  if (status === "connected" && verified) return <CheckCircle className="size-5 text-[var(--success)]" aria-hidden />;
  if (status === "error") return <AlertCircle className="size-5 text-destructive" aria-hidden />;
  return <Clock className="size-5 text-[var(--warning)]" aria-hidden />;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, "success" | "secondary" | "destructive"> = {
    connected: "success",
    pending: "secondary",
    error: "destructive",
  };
  return <Badge variant={map[status] ?? "secondary"}>{status}</Badge>;
}

export function EmailAccountsSection() {
  const accounts = mockEmailAccounts;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {accounts.map((acc) => (
        <Card key={acc.id}>
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
                <Mail className="size-6 text-muted-foreground" aria-hidden />
              </div>
              <div>
                <CardTitle className="text-base">{acc.email}</CardTitle>
                <CardDescription>{acc.provider}</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StatusIcon status={acc.status} verified={acc.verified} />
              <StatusBadge status={acc.status} />
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {acc.verified ? "Verified" : "Verification pending"}
              {acc.connectedAt && ` · Connected ${new Date(acc.connectedAt).toLocaleDateString()}`}
            </p>
            <Button variant="outline" size="sm">
              {acc.status === "connected" ? "Reconnect" : "Verify"}
            </Button>
          </CardContent>
        </Card>
      ))}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <Plus className="size-6 text-muted-foreground" aria-hidden />
          </div>
          <p className="mt-4 font-medium text-foreground">Connect account</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add a new sending account
          </p>
          <Button className="mt-4">Connect</Button>
        </CardContent>
      </Card>
    </div>
  );
}
