import apiResponse from "@/app/lib/api-response";
import CommercialPackage from "@/app/models/packages/commercial";
import ResidentialPackage from "@/app/models/packages/residential";
import getAdmin from "@/app/utils/get-admin";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const admin = await getAdmin(req);
    if (!admin) return apiResponse("Admin Required", null, 401);

    const searchParams = req.nextUrl.searchParams;
    const serviceType = searchParams.get("serviceType");

    let packages = [];
    if (serviceType === "residential") {
      packages = await ResidentialPackage.find({ admin, active: true });
    } else if (serviceType === "commercial") {
      packages = await CommercialPackage.find({ admin, active: true });
    } else {
      return apiResponse("Service type not found", null, 400);
    }

    return apiResponse(
      "success",
      { type: serviceType, count: packages.length, packages },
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
