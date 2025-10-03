// app/api/admin/loyalty/rewards/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import LoyaltySetting from "@/app/models/loyalty-settings";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const _id = (await params).id;
    const body = await req.json();

    const updated = await LoyaltySetting.findOneAndUpdate(
      { admin: user._id, "rewards._id": _id },
      { $set: { "rewards.$": body } },
      { new: true }
    );

    if (!updated) {
      return apiResponse("Reward not found", null, 404);
    }

    return apiResponse("Reward updated successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const _id = (await params).id;

    const updated = await LoyaltySetting.findOneAndUpdate(
      { admin: user._id },
      { $pull: { rewards: { _id } } },
      { new: true }
    );

    if (!updated) {
      return apiResponse("Reward not found", null, 404);
    }

    return apiResponse("Reward deleted successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
