"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockSubscribers } from "@/lib/mock-data";
import { Search, UserPlus, Users } from "lucide-react";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, "success" | "secondary" | "destructive"> = {
    active: "success",
    unsubscribed: "secondary",
    bounced: "destructive",
  };
  return <Badge variant={map[status] ?? "secondary"}>{status}</Badge>;
}

export function SubscriberManagement({
  listId,
  listName,
}: {
  listId: string;
  listName: string;
}) {
  const [search, setSearch] = useState("");
  const subscribers = mockSubscribers.filter((s) => s.listId === listId);

  const filtered = subscribers.filter(
    (s) =>
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.name?.toLowerCase().includes(search.toLowerCase()) ?? false)
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            placeholder="Search subscribers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            aria-label="Search subscribers"
          />
        </div>
        <Button>
          <UserPlus className="size-4 mr-2" aria-hidden />
          Add subscriber
        </Button>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 py-16 text-center">
          <Users className="size-12 text-muted-foreground" aria-hidden />
          <h3 className="mt-4 font-semibold text-foreground">No subscribers found</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {search
              ? "Try a different search term."
              : "Add subscribers to this list to start sending campaigns."}
          </p>
          {!search && (
            <Button className="mt-6">
              <UserPlus className="size-4 mr-2" aria-hidden />
              Add subscriber
            </Button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Subscribed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.email}</TableCell>
                  <TableCell className="text-muted-foreground">{s.name ?? "—"}</TableCell>
                  <TableCell>
                    <StatusBadge status={s.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(s.subscribedAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
