import apiResponse from "@/app/lib/api-response";
import AddOn from "@/app/models/add-ons";
import getAdmin from "@/app/utils/get-admin";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const admin = await getAdmin(req);
    if (!admin) return apiResponse("Admin Required", null, 401);

    const searchParams = req.nextUrl.searchParams;
    const serviceType = searchParams.get("serviceType");

    const addOns = await AddOn.find({
      admin,
      category: serviceType,
      active: true,
    });

    return apiResponse("success", { addOns }, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
