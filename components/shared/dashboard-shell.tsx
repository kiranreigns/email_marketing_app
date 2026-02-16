"use client";

import { SidebarProvider, useSidebar } from "@/components/shared/sidebar-provider";
import { AppSidebar } from "@/components/shared/app-sidebar";
import { AppTopbar } from "@/components/shared/app-topbar";
import { cn } from "@/lib/utils";

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();

  return (
    <>
      <AppSidebar />
      <AppTopbar />
      <main
        className={cn(
          "min-h-screen pt-16 transition-[padding] duration-200",
          collapsed ? "lg:pl-[4.5rem]" : "lg:pl-64"
        )}
      >
        <div className="p-4 lg:p-6">{children}</div>
      </main>
    </>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardShellInner>{children}</DashboardShellInner>
    </SidebarProvider>
  );
}
