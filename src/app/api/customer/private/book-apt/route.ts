import { BookingData } from "@/app/(customers)/demo/components/booking-wizard";
import apiResponse from "@/app/lib/api-response";
import { authMiddlewareCustomer } from "@/app/lib/customer-middleware";
import AddOn from "@/app/models/add-ons";
import Appointment from "@/app/models/appointments";
import CommercialPackage from "@/app/models/packages/commercial";
import ResidentialPackage from "@/app/models/packages/residential";
import { checkSlotAvailability } from "@/app/utils/check-slot-availability";
import { getBookedTime } from "@/app/utils/get-booked-time";
import { getDuration } from "@/app/utils/get-duration";
import { getPackagePrice } from "@/app/utils/get-price";
import { NextRequest, NextResponse } from "next/server";

// POST /api/appointments
export async function POST(req: NextRequest) {
  try {
    const authResponse = await authMiddlewareCustomer(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const customer = authResponse; // Retrieve user ID
    if (!customer)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const searchParams = req.nextUrl.searchParams;
    const serviceType = searchParams.get("serviceType");

    const {
      package: pkg,
      propertyDetails,
      addOns,
      date,
      timeSlot,
      note,
    } = body as BookingData;

    if (!pkg?.id || !date || !timeSlot) {
      return apiResponse("Missing required fields", null, 400);
    }

    // --- Fetch and snapshot the package ---
    const foundPackage =
      serviceType === "residential"
        ? await ResidentialPackage.findById(pkg.id)
        : await CommercialPackage.findById(pkg.id);

    if (!foundPackage) {
      return apiResponse("Package not found", null, 404);
    }

    const duration = getDuration(body);
    const packagePrice = getPackagePrice(body);

    const packageSnapshot = {
      name: foundPackage.name,
      price: packagePrice, // locked price at booking
      duration: duration?.serviceTime, // locked duration at booking
    };

    // --- Fetch and snapshot the addOns ---
    const addOnSnapshots = [];
    const addOnIds: string[] = [];

    for (const addOn of addOns || []) {
      const foundAddOn = await AddOn.findById(addOn.id);
      if (!foundAddOn) {
        return apiResponse(`Add-on not found: ${addOn.id}`, null, 404);
      }

      addOnIds.push(foundAddOn._id as string);

      addOnSnapshots.push({
        name: foundAddOn.name,
        price: addOn.price, // locked at booking
        duration: addOn.duration,
      });
    }

    const isAvailable = await checkSlotAvailability(
      customer.admin,
      date,
      timeSlot,
      duration!.serviceTime + duration!.totalAddOnDuration
    );

    if (!isAvailable)
      return apiResponse(
        "Selected time slot is no longer available",
        null,
        409
      );

    const bookedTime = getBookedTime(
      date,
      timeSlot,
      duration!.serviceTime + duration!.totalAddOnDuration
    );

    // --- Create appointment ---
    await Appointment.create({
      customer: customer._id,
      admin: customer.admin,

      package: foundPackage._id,
      packageSnapshot,

      addOns: addOnIds,
      addOnSnapshots,

      address: propertyDetails!.location,
      serviceType,

      date,
      bookedTime,

      status: "upcoming",
      note,
    });

    return apiResponse("Appointment created successfully", null, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
