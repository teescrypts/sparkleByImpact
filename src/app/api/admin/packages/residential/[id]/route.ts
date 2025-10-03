// app/api/admin/packages/residential/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import ResidentialPackage from "@/app/models/packages/residential";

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
    const updateData = await req.json();

    // replace-all update (arrays, fields, etc.)
    const updatedPackage = await ResidentialPackage.findOneAndUpdate(
      { _id, admin: user._id },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedPackage) {
      return apiResponse("Residential package not found", null, 404);
    }

    return apiResponse("Residential package updated successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
