// app/api/admin/loyalty/rewards/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import LoyaltySetting from "@/app/models/loyalty-settings";

export async function POST(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const { name, description, pointsRequired, status, category } =
      await req.json();

    const updated = await LoyaltySetting.findOneAndUpdate(
      { admin: user._id },
      {
        $push: {
          rewards: {
            name,
            description,
            pointsRequired,
            status: status || "coming-soon",
            category,
          },
        },
      },
      { new: true, upsert: true }
    );

    return apiResponse("Reward added successfully", updated, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
