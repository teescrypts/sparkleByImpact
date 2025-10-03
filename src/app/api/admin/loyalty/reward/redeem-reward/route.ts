import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import RewardRedemption, {
  IRewardRedemption,
} from "@/app/models/reward-redemption";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const authResponse = await authMiddleware(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const admin = authResponse;
    if (!admin)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Parse query params
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") as
      | IRewardRedemption["status"]
      | null;

    // ⚠️ Remember to use Mongoose transactions in production
    const redemptions = await RewardRedemption.find({
      admin: admin._id,
      status,
    })
      .populate("customer", "fname lname") // 👈 fetch fname and lname
      .lean();

    const formatted = redemptions.map((r) => {
      const c = r.customer as { fname?: string; lname?: string };
      return {
        id: (r._id as string).toString(),
        customer: `${c.fname ?? ""} ${c.lname ?? ""}`.trim() || "Unknown",
        reward: r.rewardSnapshot?.name ?? "Unknown reward", // 👈 snapshot for safety
        pointsUsed: r.pointsUsed,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
      };
    });

    return apiResponse(
      "Reward redemptions fetched",
      { redemptions: formatted },
      200
    );
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authResponse = await authMiddleware(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const admin = authResponse;
    if (!admin)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id, status } = await req.json();

    // validate status
    const validStatuses: IRewardRedemption["status"][] = [
      "pending",
      "approved",
      "rejected",
    ];
    if (!validStatuses.includes(status)) {
      return apiResponse("Invalid status value", null, 400);
    }

    // ⚠️ Remember to use Mongoose transactions in production
    const redemption = await RewardRedemption.findOneAndUpdate(
      { _id: id, admin: admin._id }, // ensure admin owns it
      { status }
    );

    if (!redemption) {
      return apiResponse("Redemption not found", null, 404);
    }

    return apiResponse("Reward redemption status updated", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}
