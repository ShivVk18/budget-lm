import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const lead =
      await prisma.lead.create({
        data: {
          email: body.email,

          companyName:
            body.companyName || null,

          role:
            body.role || null,

          teamSize:
            body.teamSize || null,

          auditId:
            body.auditId || null,
        },
      });

    return NextResponse.json({
      success: true,
      lead,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to save lead",
      },

      {
        status: 500,
      }
    );
  }
}