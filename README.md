# 360Airo – Email Marketing & Automation Platform

A production-ready email marketing and automation app built with **Next.js (App Router)**, **TypeScript**, and **shadcn/ui**. Includes a SaaS-style UI with dark/light theme, collapsible sidebar, and mock data for lists, campaigns, analytics, and email accounts.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4, shadcn/ui (Radix primitives) |
| Icons | lucide-react |
| Charts | Recharts (client-only) |
| Utilities | clsx, tailwind-merge, class-variance-authority |

---

## Getting Started

### Prerequisites

- **Node.js** 18+  
- **npm** (or yarn / pnpm)

### Install & run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:3000**. Use the theme toggle (top-right) for light/dark mode.

### Other scripts

```bash
npm run build   # Production build
npm run start   # Run production server
npm run lint    # Run ESLint
```

---

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Dashboard layout (sidebar + topbar)
│   │   ├── dashboard/      # Dashboard home
│   │   ├── lists/          # Email lists (+ [id] for subscribers)
│   │   ├── accounts/       # Email accounts
│   │   ├── campaigns/      # Campaigns
│   │   ├── analytics/      # Analytics
│   │   └── settings/       # Settings placeholder
│   ├── login/
│   ├── register/
│   ├── forgot-password/
│   ├── layout.tsx          # Root layout + ThemeProvider
│   ├── page.tsx            # Landing page
│   ├── error.tsx           # Error boundary
│   ├── loading.tsx         # Global loading skeleton
│   └── not-found.tsx       # 404 page
├── components/
│   ├── ui/                 # Primitives (Button, Input, Card, Dialog, Table, etc.)
│   └── shared/             # AppSidebar, AppTopbar, ThemeToggle, SidebarProvider, DashboardShell
├── features/               # Feature-specific UI
│   ├── dashboard/          # Dashboard charts (client)
│   ├── lists/              # Lists table, list modal, subscriber management
│   ├── accounts/           # Email accounts section
│   ├── campaigns/          # Campaigns section
│   └── analytics/          # Analytics charts + table (client)
├── hooks/
│   └── use-theme.tsx       # Theme context (light / dark / system)
├── lib/
│   ├── utils.ts            # cn() and helpers
│   └── mock-data.ts        # Mock lists, campaigns, analytics, accounts
└── types/
    └── index.ts            # Shared TypeScript types
```

---

## Routes & Features

| Route | Description |
|-------|-------------|
| `/` | Landing: hero, features, testimonials, pricing, footer |
| `/login` | Sign in + link to forgot password |
| `/register` | Create account |
| `/forgot-password` | Request password reset |
| `/dashboard` | Summary cards, open/click charts, quick actions, recent campaigns |
| `/lists` | Email lists table, create/edit list modal |
| `/lists/[id]` | Subscriber list: search, table, empty state |
| `/accounts` | Connected email accounts, status, connect CTA |
| `/campaigns` | Campaign builder (template/list), campaign list with tabs |
| `/analytics` | Open/click charts, campaign performance table |
| `/settings` | Placeholder settings page |

All routes under `(dashboard)` use the **app layout**: collapsible sidebar + topbar. Sidebar collapses to icons after navigation; hover to show labels.

---

## Theming

- **Tokens** in `app/globals.css`: `--primary`, `--background`, `--muted`, `--destructive`, etc. Light and dark values under `:root` and `.dark`.
- **ThemeProvider** in `app/layout.tsx`; **ThemeToggle** in the topbar (Light / Dark / System).
- Theme preference is stored in `localStorage` and applied via the `dark` class on `<html>`.

---

## Mock Data

Data lives in **`lib/mock-data.ts`**:

- `mockLists` – email lists (name, description, subscriber count)
- `mockSubscribers` – subscribers per list (email, name, status)
- `mockEmailAccounts` – sending accounts (email, provider, status, verified)
- `mockCampaigns` – campaigns (name, status, subject, open/click/bounce rates)
- `mockDashboardStats` – totals and averages
- `mockOpenRateData` / `mockClickRateData` – chart data
- `mockPerformanceTable` – campaign performance rows

Replace these with API calls or a real data layer when wiring to a backend.

---

## UI Components

Reusable primitives in **`components/ui/`**:

- **Button** (variants: default, destructive, outline, secondary, ghost, link; sizes)
- **Input**, **Textarea**, **Label**
- **Select**, **Dropdown** (Radix)
- **Card** (Header, Title, Description, Content, Footer)
- **Badge** (default, secondary, destructive, success, warning, outline)
- **Tabs**, **Dialog** (modal), **Table**, **Skeleton**, **Separator**, **Tooltip**, **Loader**

Use the **`cn()`** helper from `lib/utils` for conditional class names.

---

## Sidebar Behavior

- **Desktop (lg+)**: Sidebar is fixed; after clicking a nav link it collapses to **icons only**. **Hover** to expand and show labels (overlay). No collapse button.
- **Mobile**: Sidebar is hidden by default. **Hamburger** in the topbar opens it; overlay or nav link closes it.
- **State**: `SidebarProvider` in `DashboardShell` holds `collapsed` and `mobileOpen`; sidebar and topbar consume it for layout and visibility.

---

## Charts & SSR

Recharts is used only on the client to avoid SSR issues:

- **Dashboard**: `DashboardChartsClient` in `features/dashboard/dashboard-charts-client.tsx` loads with `dynamic(..., { ssr: false })`.
- **Analytics**: `AnalyticsSectionClient` in `features/analytics/analytics-section-client.tsx` same pattern.

Chart components live in `features/dashboard/dashboard-charts.tsx` and `features/analytics/analytics-section.tsx`.

---

## Extending the App

1. **New page**: Add a route under `app/(dashboard)/` or a new segment; use existing layout or wrap with `DashboardShell` if needed.
2. **New UI primitive**: Add under `components/ui/` using Radix + Tailwind; follow existing patterns (e.g. `button.tsx`, `card.tsx`).
3. **New feature**: Add a folder under `features/` and import from the relevant `app/` page.
4. **Real data**: Replace imports from `lib/mock-data.ts` with API calls or a client/store layer; keep types in `types/index.ts`.

---

