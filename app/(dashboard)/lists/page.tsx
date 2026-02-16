import { EmailListsTable } from "@/features/lists/email-lists-table";
import { ListModal } from "@/features/lists/list-modal";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ListsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Email lists
          </h1>
          <p className="mt-1 text-muted-foreground">
            Create and manage your subscriber lists
          </p>
        </div>
        <ListModal
          trigger={<Button><Plus className="size-4 mr-2" aria-hidden />Create list</Button>}
        />
      </div>
      <EmailListsTable />
    </div>
  );
}
