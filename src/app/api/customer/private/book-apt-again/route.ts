// app/api/appointments/book-again/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddlewareCustomer } from "@/app/lib/customer-middleware";
import Appointment from "@/app/models/appointments";
import { checkSlotAvailability } from "@/app/utils/check-slot-availability";

export async function POST(req: NextRequest) {
  try {
    const authResponse = await authMiddlewareCustomer(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const customer = authResponse; // Retrieve user ID
    if (!customer)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // ✅ Parse body
    const { appointmentId, date, bookedTime, note } = await req.json();

    if (!appointmentId || !date || !bookedTime?.from || !bookedTime?.to) {
      return apiResponse("Missing required fields", null, 400);
    }

    // ✅ Find original appointment
    const existing = await Appointment.findOne({
      _id: appointmentId,
      customer: customer._id,
    });

    if (!existing) {
      return apiResponse("Appointment not found", null, 404);
    }

    // ✅ Calculate total duration for slot check
    const totalDuration =
      existing.packageSnapshot.duration +
      (existing.addOnSnapshots?.reduce(
        (sum, addon) => sum + addon.duration,
        0
      ) || 0);

    // ✅ Ensure slot is free
    const isAvailable = await checkSlotAvailability(
      customer.admin,
      date,
      bookedTime.from,
      totalDuration
    );

    if (!isAvailable) {
      return apiResponse(
        "Selected time slot is no longer available",
        null,
        409
      );
    }

    // ✅ Create new appointment from old snapshot
    await Appointment.create({
      customer: customer._id,
      admin: customer.admin,

      serviceType: existing.serviceType,

      package: existing.package,
      packageSnapshot: existing.packageSnapshot,

      addOns: existing.addOns,
      addOnSnapshots: existing.addOnSnapshots,

      date,
      bookedTime,

      address: existing.address,

      note: note || existing.note,
      status: "upcoming",
    });

    return apiResponse("Appointment booked again successfully", null, 201);
  } catch (err) {
    return apiResponse(
      err instanceof Error ? err.message : "Something went wrong",
      null,
      500
    );
  }
}
