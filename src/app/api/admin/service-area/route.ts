import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import ServiceContent from "@/app/models/service-content";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse; // Authenticated user
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { description, coverageItems, disclaimer } = await req.json();

    const serviceContent = await ServiceContent.findOne({ admin: user._id });

    if (!serviceContent) {
      return apiResponse("Service content not found", null, 404);
    }

    // Update description
    if (description !== undefined) {
      serviceContent.description = description;
    }

    // Update disclaimer
    if (disclaimer !== undefined) {
      serviceContent.disclaimer = disclaimer;
    }

    // Update coverage items (replace with array of { name } objects)
    if (coverageItems !== undefined) {
      serviceContent.coverageItems = coverageItems.map(
        (item: { _id?: string; name: string }) => {
          if (item._id) {
            // Keep _id if exists (updating existing one)
            return { _id: item._id, name: item.name };
          }
          // Otherwise create a new one
          return { name: item.name };
        }
      );
    }

    await serviceContent.save();

    return apiResponse(
      "Service content updated successfully",
      serviceContent,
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
