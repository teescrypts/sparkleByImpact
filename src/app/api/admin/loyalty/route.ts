// app/api/admin/loyalty/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import LoyaltySetting from "@/app/models/loyalty-settings";
import RewardRedemption from "@/app/models/reward-redemption";

// ================= GET =================
export async function GET(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const admin = authResponse;
  if (!admin) return apiResponse("Unauthorized", null, 401);

  try {
    let settings = await LoyaltySetting.findOne({ admin: admin._id });

    if (!settings) {
      settings = await LoyaltySetting.create({
        admin: admin._id,
      });
    }

    const pendingRedeemedPoints = await RewardRedemption.countDocuments({
      admin: admin._id,
    });

    return apiResponse(
      "Loyalty settings fetched successfully",
      { settings, pendingRedeemedPoints },
      200
    );
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

// ================= POST =================
export async function POST(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const {
      programActive,
      pointsPerReferral,
      minAppointmentsPerMonth,
      pointsForThreshold,
    } = await req.json();

    await LoyaltySetting.findOneAndUpdate(
      { admin: user._id },
      {
        $set: {
          programActive,
          pointsPerReferral,
          minAppointmentsPerMonth,
          pointsForThreshold,
        },
      },
      { new: true, upsert: true }
    );

    return apiResponse("Loyalty settings updated successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
