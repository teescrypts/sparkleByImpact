import apiResponse from "@/app/lib/api-response";
import { authMiddlewareCustomer } from "@/app/lib/customer-middleware";
import LoyaltyBalance, { ILoyaltyBalance } from "@/app/models/loyalty-balance";
import LoyaltySetting, { ILoyaltySetting } from "@/app/models/loyalty-settings";
import RewardRedemption from "@/app/models/reward-redemption";
import { NextRequest, NextResponse } from "next/server";

// Use Mongoose tranation in productione

export async function POST(req: NextRequest) {
  try {
    const authResponse = await authMiddlewareCustomer(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const customer = authResponse; // Retrieve user ID
    if (!customer)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { rewardId } = await req.json();

    const settings = await LoyaltySetting.findOne<ILoyaltySetting>({
      admin: customer.admin,
      programActive: true,
    });

    if (!settings)
      return apiResponse(
        "Our loyalty proram is currently inactive. Please try again later",
        null,
        400
      );

    const balance = await LoyaltyBalance.findOne<ILoyaltyBalance>({
      admin: customer.admin,
      customer: customer._id,
    });

    if (!balance)
      return apiResponse("Something went wrong. Please contact us", null, 400);

    const usedPoints = balance.transactions
      .filter((trx) => trx.type === "redeem")
      .map((trx) => trx.points);

    const usePointSum = usedPoints.length
      ? usedPoints.reduce((a, b) => a + b, 0)
      : 0;

    const availabalance = balance.totalPoints - usePointSum;

    const rewards = settings.rewards;
    const selectedReward = rewards.find(
      (reward) => reward._id?.toString() === rewardId
    );

    if (!selectedReward)
      return apiResponse("This reward is no more available", null, 400);

    if (selectedReward.pointsRequired > availabalance)
      return apiResponse("Invalid operation", null, 400);

    balance.transactions = [
      ...balance.transactions,
      {
        type: "redeem",
        source: "reward",
        points: selectedReward.pointsRequired,
        description: `You redeemed with ${selectedReward.pointsRequired} points`,
      },
    ];

    await balance.save();

    const reward = new RewardRedemption({
      customer: customer._id,
      admin: customer.admin,
      reward: selectedReward._id,
      rewardSnapshot: selectedReward,
      pointsUsed: selectedReward.pointsRequired,
    });

    await reward.save();

    return apiResponse("Reward redeemed successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}

