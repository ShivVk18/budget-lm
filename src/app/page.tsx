// src/app/page.tsx

import Link from "next/link";

import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  BadgeDollarSign,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* NAVBAR */}
      <header className="border-b sticky top-0 bg-white/80 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-black text-white flex items-center justify-center font-bold">
              B
            </div>

            <h1 className="text-xl font-bold">
              BudgetLM
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/audit">
              <Button className="rounded-xl">
                Start Audit
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-100 to-white" />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 border rounded-full px-4 py-2 mb-8 bg-white shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-600" />

              <span className="text-sm font-medium">
                AI Spend Optimization Platform
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tight leading-tight">
              Stop Overpaying
              <br />
              for AI Tools.
            </h1>

            <p className="mt-8 text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Audit ChatGPT, Claude, Cursor,
              Copilot & more in under 60
              seconds. Discover hidden savings
              opportunities across your AI
              stack.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/audit">
                <Button
                  size="lg"
                  className="rounded-2xl h-14 px-8 text-base"
                >
                  Start Free Audit

                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>

              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl h-14 px-8 text-base"
              >
                View Demo Report
              </Button>
            </div>

            {/* STATS */}
            <div className="mt-16 flex flex-wrap gap-10">
              <div>
                <h2 className="text-4xl font-bold">
                  $4.2M+
                </h2>

                <p className="text-muted-foreground mt-1">
                  Potential savings identified
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">
                  12k+
                </h2>

                <p className="text-muted-foreground mt-1">
                  AI audits generated
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">
                  38%
                </h2>

                <p className="text-muted-foreground mt-1">
                  Average spend reduction
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-5xl font-bold tracking-tight">
              Everything you need to optimize
              AI spending.
            </h2>

            <p className="mt-6 text-lg text-muted-foreground">
              Designed for startups, engineering
              teams, and AI-heavy businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="rounded-3xl border shadow-sm">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-blue-600" />
                </div>

                <h3 className="text-2xl font-semibold">
                  Smart Recommendations
                </h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Discover cheaper plans,
                  redundant subscriptions, and
                  better AI tooling alternatives.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border shadow-sm">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                  <BadgeDollarSign className="w-7 h-7 text-green-600" />
                </div>

                <h3 className="text-2xl font-semibold">
                  Real Savings Insights
                </h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Calculate monthly and annual
                  savings instantly with detailed
                  per-tool analysis.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border shadow-sm">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-purple-600" />
                </div>

                <h3 className="text-2xl font-semibold">
                  Shareable Reports
                </h3>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Generate beautiful public audit
                  reports for your team, clients,
                  or stakeholders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold tracking-tight">
              Optimize your AI stack in minutes.
            </h2>

            <p className="mt-6 text-lg text-muted-foreground">
              No setup. No integrations. Just
              actionable insights.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Enter Your AI Stack",
                desc: "Add ChatGPT, Claude, Cursor, Copilot and other tools your team uses.",
              },

              {
                step: "02",
                title: "Generate Instant Audit",
                desc: "Analyze pricing inefficiencies, unnecessary plans, and optimization opportunities.",
              },

              {
                step: "03",
                title: "Reduce AI Costs",
                desc: "Apply recommendations and potentially save thousands annually.",
              },
            ].map((item) => (
              <Card
                key={item.step}
                className="rounded-3xl border bg-white"
              >
                <CardContent className="p-8">
                  <div className="text-sm font-semibold text-muted-foreground">
                    {item.step}
                  </div>

                  <h3 className="mt-4 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28">
        <div className="max-w-5xl mx-auto px-6">
          <Card className="rounded-[2rem] border shadow-2xl overflow-hidden bg-black text-white">
            <CardContent className="p-14 text-center">
              <h2 className="text-5xl font-bold tracking-tight">
                Discover hidden AI savings today.
              </h2>

              <p className="mt-6 text-lg text-neutral-300 max-w-2xl mx-auto">
                Join startups and engineering
                teams optimizing their AI tooling
                costs with BudgetLM.
              </p>

              <div className="mt-10">
                <Link href="/audit">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="rounded-2xl h-14 px-8 text-base"
                  >
                    Generate Free Audit

                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 BudgetLM. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/">
              Privacy
            </Link>

            <Link href="/">
              Terms
            </Link>

            <Link href="/audit">
              Audit
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}