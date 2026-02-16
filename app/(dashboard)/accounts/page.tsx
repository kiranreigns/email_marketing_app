import { EmailAccountsSection } from "@/features/accounts/email-accounts-section";

export default function AccountsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Email accounts
        </h1>
        <p className="mt-1 text-muted-foreground">
          Connect and manage sending accounts
        </p>
      </div>
      <EmailAccountsSection />
    </div>
  );
}
