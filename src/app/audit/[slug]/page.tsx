import { prisma } from "@/lib/prisma";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  TrendingUp,
  Sparkles,
} from "lucide-react";
import LeadCapture from "@/components/audit/LeadCapture";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {

  const { slug } = await params;

  const audit = await prisma.audit.findUnique({
    where: {
      publicSlug: slug,
    },
  });

  if (!audit) {
    return {
      title: "Audit Not Found",
    };
  }

  return {
    title: `Save $${audit.annualSavings}/year on AI tools`,

    description:
      "AI spend optimization report generated with BudgetLM.",

    openGraph: {
      title: `Potential Savings: $${audit.annualSavings}/year`,

      description:
        "Discover hidden savings across your AI stack.",

      images: [
        "/og-image.png",
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: `Save $${audit.annualSavings}/year on AI tools`,

      description:
        "AI spend audit generated with BudgetLM.",

      images: [
        "/og-image.png",
      ],
    },
  };
}

export default async function AuditReportPage({
  params,
}: Props) {

  const { slug } = await params;

  const audit = await prisma.audit.findUnique({
    where: {
      publicSlug: slug,
    },

    include: {
      tools: true,
    },
  });

  if (!audit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Audit Not Found
        </h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <Card className="rounded-3xl shadow-xl border mb-10">
          <CardContent className="p-10">
            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-3xl bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>

              <div>
                <p className="text-muted-foreground">
                  Estimated Savings
                </p>

                <h1 className="text-5xl font-bold">
                  ${audit.totalSavings}/mo
                </h1>

                <p className="text-lg text-muted-foreground mt-2">
                  ${audit.annualSavings}/year potential savings
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* TOOL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {audit.tools.map((tool) => (
            <Card
              key={tool.id}
              className="rounded-3xl shadow-sm"
            >
              <CardHeader>
                <div className="flex items-center justify-between">

                  <CardTitle className="capitalize text-2xl">
                    {tool.toolName}
                  </CardTitle>

                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                  </div>

                </div>
              </CardHeader>

              <CardContent className="space-y-4">

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Current Plan
                  </span>

                  <span className="font-medium capitalize">
                    {tool.currentPlan}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Recommended
                  </span>

                  <span className="font-medium text-green-600 capitalize">
                    {tool.recommendedPlan}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Savings
                  </span>

                  <span className="font-bold text-green-600">
                    ${tool.savings}/mo
                  </span>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tool.reasoning}
                  </p>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

      <LeadCapture auditId={audit.id} />

        <Card className="rounded-3xl shadow-sm mb-10">
  <CardHeader>
    <CardTitle>
      AI Generated Summary
    </CardTitle>
  </CardHeader>

  <CardContent>
    <p className="text-muted-foreground leading-relaxed text-lg">
      {audit.summary}
    </p>
  </CardContent>
</Card>

      </div>
    </main>
  );
}