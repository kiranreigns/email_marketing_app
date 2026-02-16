"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Mail, Menu } from "lucide-react";
import { useSidebar } from "@/components/shared/sidebar-provider";
import { cn } from "@/lib/utils";

export function AppTopbar() {
  const { collapsed, mobileOpen, setMobileOpen } = useSidebar();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-[padding] duration-200",
        collapsed ? "lg:pl-[4.5rem]" : "lg:pl-64"
      )}
      role="banner"
    >
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <Menu className="size-5" aria-hidden />
        </Button>
        <Link
          href="/"
          className="flex items-center gap-2 lg:hidden"
          aria-label="360Airo home"
        >
          <Mail className="size-6 text-primary" aria-hidden />
          <span className="font-semibold">360Airo</span>
        </Link>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="sm" asChild>
          <Link href="/login">Sign in</Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/register">Get started</Link>
        </Button>
      </div>
    </header>
  );
}
