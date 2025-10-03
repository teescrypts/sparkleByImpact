import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import AddOn from "@/app/models/add-ons";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const _id = (await params).id;

    const deletedAddOn = await AddOn.findOneAndDelete({
      _id,
      admin: user._id, // ✅ ensure add-on belongs to this admin
    });

    if (!deletedAddOn) {
      return apiResponse("Add-on not found", null, 404);
    }

    return apiResponse("Add-on deleted successfully", deletedAddOn, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
