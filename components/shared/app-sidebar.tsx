"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  List,
  Send,
  BarChart3,
  Settings,
  Inbox,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/shared/sidebar-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/lists", label: "Email Lists", icon: List },
  { href: "/accounts", label: "Email Accounts", icon: Inbox },
  { href: "/campaigns", label: "Campaigns", icon: Send },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();
  const [hoverExpanded, setHoverExpanded] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  // After navigation: collapse to icons only. On hover (desktop): show labels.
  const onNavClick = () => {
    closeMobile();
    setCollapsed(true);
  };

  const showLabels = !collapsed || mobileOpen || hoverExpanded;
  const isNarrow = collapsed && !hoverExpanded && !mobileOpen;

  return (
    <>
      {/* Overlay when sidebar is open on mobile */}
      <button
        type="button"
        aria-hidden
        className={cn(
          "fixed inset-0 z-30 bg-black/50 transition-opacity lg:hidden",
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeMobile}
        tabIndex={-1}
      />
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen border-r bg-card transition-[transform,width] duration-200 ease-in-out max-lg:w-64 max-lg:shadow-xl lg:translate-x-0",
          mobileOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full",
          isNarrow ? "z-40 lg:w-[4.5rem]" : "z-50 lg:w-64 lg:shadow-lg"
        )}
        aria-label="Main navigation"
        aria-expanded={showLabels}
        onMouseEnter={() => setHoverExpanded(true)}
        onMouseLeave={() => setHoverExpanded(false)}
      >
        <div className="flex h-full flex-col">
          <div
            className={cn(
              "flex h-16 items-center border-b px-3 transition-[padding] duration-200",
              isNarrow && "lg:justify-center lg:px-0",
              showLabels && "lg:gap-2 lg:px-4"
            )}
          >
            <Mail className="size-8 shrink-0 text-primary" aria-hidden />
            {showLabels && (
              <span className="font-semibold text-foreground truncate">
                360Airo
              </span>
            )}
          </div>
          <nav className="flex-1 space-y-1 p-3" aria-label="Primary">
            <TooltipProvider delayDuration={0}>
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");
                const link = (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavClick}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isNarrow && "lg:justify-center lg:px-0",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={isNarrow ? item.label : undefined}
                  >
                    <item.icon className="size-5 shrink-0" aria-hidden />
                    {showLabels && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                );
                return isNarrow ? (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right" sideOffset={8}>
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  link
                );
              })}
            </TooltipProvider>
          </nav>
          <div className="border-t p-3">
            <TooltipProvider delayDuration={0}>
              {isNarrow ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href="/settings"
                      onClick={onNavClick}
                      className="flex items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:mx-0"
                      aria-label="Settings"
                    >
                      <Settings className="size-5 shrink-0" aria-hidden />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right" sideOffset={8}>
                    Settings
                  </TooltipContent>
                </Tooltip>
              ) : (
                <Link
                  href="/settings"
                  onClick={onNavClick}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Settings className="size-5 shrink-0" aria-hidden />
                  Settings
                </Link>
              )}
            </TooltipProvider>
          </div>
        </div>
      </aside>
    </>
  );
}
