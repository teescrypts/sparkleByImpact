// app/api/admin/service-content/route.ts
import { NextRequest } from "next/server";
import apiResponse from "@/app/lib/api-response";
import getAdmin from "@/app/utils/get-admin";
import ServiceContent from "@/app/models/service-content";

export async function GET(req: NextRequest) {
  const admin = await getAdmin(req);
  if (!admin) return apiResponse("Admin Required", null, 401);

  try {
    const content = await ServiceContent.findOne({ admin });

    if (!content) {
      return apiResponse("No service content found", null, 404);
    }

    return apiResponse(
      "Service content fetched successfully",
      { content },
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
