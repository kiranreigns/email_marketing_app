import { SubscriberManagement } from "@/features/lists/subscriber-management";
import { notFound } from "next/navigation";
import { mockLists } from "@/lib/mock-data";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ListDetailPage({ params }: PageProps) {
  const { id } = await params;
  const list = mockLists.find((l) => l.id === id);
  if (!list) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/lists" aria-label="Back to lists">
            <ChevronLeft className="size-4" aria-hidden />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {list.name}
          </h1>
          <p className="text-muted-foreground">
            {list.subscriberCount.toLocaleString()} subscribers
          </p>
        </div>
      </div>
      <SubscriberManagement listId={id} listName={list.name} />
    </div>
  );
}
