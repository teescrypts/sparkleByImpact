import apiResponse from "@/app/lib/api-response";
import { authMiddlewareCustomer } from "@/app/lib/customer-middleware";
import LoyaltyBalance from "@/app/models/loyalty-balance";
import LoyaltySetting from "@/app/models/loyalty-settings";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const authResponse = await authMiddlewareCustomer(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const customer = authResponse; // Retrieve user ID
    if (!customer)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const loyaltyBalance = await LoyaltyBalance.findOne({
      customer: customer._id,
    });
    const loyaltySetting = await LoyaltySetting.findOne({
      admin: customer.admin,
    });

    return apiResponse("Success", { loyaltyBalance, loyaltySetting }, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}
