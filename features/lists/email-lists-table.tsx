"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { mockLists } from "@/lib/mock-data";
import { ListModal } from "./list-modal";
import { Pencil, Users, Inbox } from "lucide-react";

export function EmailListsTable() {
  const [loading] = useState(false);
  const [lists, setLists] = useState(mockLists);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (lists.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 py-16 text-center">
        <Inbox className="size-12 text-muted-foreground" aria-hidden />
        <h3 className="mt-4 font-semibold text-foreground">No lists yet</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Create your first list to start collecting subscribers and sending campaigns.
        </p>
        <ListModal
          trigger={
            <Button className="mt-6">
              <Users className="size-4 mr-2" aria-hidden />
              Create list
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Subscribers</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lists.map((list) => (
            <TableRow key={list.id}>
              <TableCell className="font-medium">{list.name}</TableCell>
              <TableCell className="text-muted-foreground">{list.description}</TableCell>
              <TableCell className="text-right">
                {list.subscriberCount.toLocaleString()}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon-sm" asChild>
                    <Link href={`/lists/${list.id}`} aria-label={`Manage ${list.name}`}>
                      <Users className="size-4" aria-hidden />
                    </Link>
                  </Button>
                  <ListModal
                    trigger={
                      <Button variant="ghost" size="icon-sm" aria-label={`Edit ${list.name}`}>
                        <Pencil className="size-4" aria-hidden />
                      </Button>
                    }
                    defaultValues={list}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
