import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Mail,
  BarChart3,
  Zap,
  Shield,
  Quote,
  Check,
  ArrowRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Mail className="size-8 text-primary" aria-hidden />
            360Airo
          </Link>
          <nav className="flex items-center gap-4" aria-label="Main">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign in
            </Link>
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative overflow-hidden px-4 py-20 sm:py-28 lg:py-36"
        aria-labelledby="hero-heading"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Email marketing that{" "}
            <span className="text-primary">converts</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Build lists, design campaigns, and track performance—all in one
            place. Simple, powerful, and built for growth.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/register">
                Start free trial
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">View dashboard</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="border-t bg-muted/30 px-4 py-16 sm:py-24"
        aria-labelledby="features-heading"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="features-heading"
            className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Everything you need to grow
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            From list management to analytics, we’ve got you covered.
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Mail,
                title: "Campaigns",
                description:
                  "Drag-and-drop builder, templates, and scheduling so you can send beautiful emails in minutes.",
              },
              {
                icon: BarChart3,
                title: "Analytics",
                description:
                  "Open rates, click maps, and conversion tracking so you know what’s working.",
              },
              {
                icon: Zap,
                title: "Automation",
                description:
                  "Welcome series, drip campaigns, and triggers to engage subscribers without the manual work.",
              },
              {
                icon: Shield,
                title: "Deliverability",
                description:
                  "Best practices built in so your emails land in the inbox, not the spam folder.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="size-6" aria-hidden />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="px-4 py-16 sm:py-24"
        aria-labelledby="testimonials-heading"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="testimonials-heading"
            className="text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Loved by marketing teams
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[
              {
                quote:
                  "360Airo cut our campaign setup time in half. The analytics are clear and actionable.",
                author: "Jordan Lee",
                role: "Head of Marketing, TechCo",
              },
              {
                quote:
                  "Finally an email tool that doesn’t get in the way. We shipped our first campaign in a day.",
                author: "Sam Chen",
                role: "Growth Lead, StartupXYZ",
              },
            ].map((t) => (
              <blockquote
                key={t.author}
                className="rounded-xl border bg-card p-6 shadow-sm"
              >
                <Quote className="size-10 text-primary/30" aria-hidden />
                <p className="mt-2 text-foreground">{t.quote}</p>
                <footer className="mt-4 text-sm text-muted-foreground">
                  — {t.author}, {t.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section
        className="border-t bg-muted/30 px-4 py-16 sm:py-24"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="pricing-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Simple pricing
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free. Scale when you’re ready.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            {[
              { name: "Starter", price: "Free", desc: "Up to 1,000 subscribers" },
              {
                name: "Pro",
                price: "$29/mo",
                desc: "Up to 10,000 subscribers",
              },
              {
                name: "Business",
                price: "$99/mo",
                desc: "Unlimited subscribers",
              },
            ].map((p) => (
              <div
                key={p.name}
                className="flex w-full flex-col rounded-xl border bg-card p-6 shadow-sm sm:w-56"
              >
                <h3 className="font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-2xl font-bold text-primary">{p.price}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <ul className="mt-4 space-y-2 text-left text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[var(--success)]" aria-hidden />
                    Campaigns
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[var(--success)]" aria-hidden />
                    Analytics
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 text-[var(--success)]" aria-hidden />
                    Support
                  </li>
                </ul>
                <Button className="mt-6 w-full" variant="outline" asChild>
                  <Link href="/register">Get started</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Mail className="size-6 text-primary" aria-hidden />
            360Airo
          </Link>
          <nav className="flex gap-6 text-sm text-muted-foreground" aria-label="Footer">
            <Link href="/login" className="hover:text-foreground">Sign in</Link>
            <Link href="/register" className="hover:text-foreground">Register</Link>
            <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
          </nav>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} 360Airo. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
