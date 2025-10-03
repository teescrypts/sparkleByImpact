import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import {
  residentialDefaults,
  commercialDefaults,
} from "@/app/lib/seed-packages";
import CommercialPackage from "@/app/models/packages/commercial";
import ResidentialPackage from "@/app/models/packages/residential";
import {  ObjectId } from "mongoose";
import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/packages?type=residential|commercial
 */
export async function GET(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const type = req.nextUrl.searchParams.get("type");
    if (!type || !["residential", "commercial"].includes(type)) {
      return apiResponse(
        "Invalid or missing `type` query (residential|commercial)",
        null,
        400
      );
    }

    let packages =
      type === "residential"
        ? await ResidentialPackage.find({ admin: user._id })
        : await CommercialPackage.find({ admin: user._id });

    if (!packages || packages.length === 0) {
      const seedData =
        type === "residential"
          ? residentialDefaults(user._id as ObjectId)
          : commercialDefaults(user._id as ObjectId);

      packages =
        type === "residential"
          ? await ResidentialPackage.insertMany(seedData)
          : await CommercialPackage.insertMany(seedData);
    }

    return apiResponse(
      "success",
      { type, count: packages.length, packages },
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
