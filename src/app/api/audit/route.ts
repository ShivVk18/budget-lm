import { NextResponse } from "next/server";

import { randomUUID } from "crypto";

import { prisma } from "@/lib/prisma";

import { generateAudit } from "@/lib/audit/auditEngine";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = generateAudit(body.tools);

    const slug = randomUUID().slice(0, 8);

    const savedAudit =
      await prisma.audit.create({
        data: {
  publicSlug: slug,

  totalMonthly:
    result.totalSavings,

  totalSavings:
    result.totalSavings,

  annualSavings:
    result.annualSavings,

  tools: {
    create:
      result.recommendations.map(
        (item: any) => ({
          toolName:
            item.tool,

          currentPlan:
            item.currentPlan,

          recommendedPlan:
            item.recommendedPlan,

          monthlySpend:
            item.savings,

          savings:
            item.savings,

          reasoning:
            item.reason,
        })
      ),
  },
},

        include: {
          tools: true,
        },
      });

    return NextResponse.json({
      recommendations:
        result.recommendations,

      totalSavings:
        result.totalSavings,

      annualSavings:
        result.annualSavings,

      slug:
        savedAudit.publicSlug,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to generate audit",
      },

      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
  });
}