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

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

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

      </div>
    </main>
  );
}