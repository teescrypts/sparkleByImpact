// app/api/appointments/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import Appointment from "@/app/models/appointments";
import { authMiddlewareCustomer } from "@/app/lib/customer-middleware";

export async function GET(req: NextRequest) {
  try {
    const authResponse = await authMiddlewareCustomer(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const customer = authResponse; // Retrieve user ID
    if (!customer)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // fetch customer’s appointments
    const appointments = await Appointment.find({ customer: customer._id })
      .sort({ date: -1, "bookedTime.from": -1 })
      .lean();

    // transform DB → UI
    const mapped = appointments.map((a) => {
      const totalPrice =
        a.packageSnapshot.price +
        (a.addOnSnapshots?.reduce((sum, addon) => sum + addon.price, 0) || 0);

      const totalDuration =
        a.packageSnapshot.duration +
        (a.addOnSnapshots?.reduce((sum, addon) => sum + addon.duration, 0) ||
          0);

      return {
        id: a._id.toString(),
        packageName: a.packageSnapshot.name,
        addOnsName: a.addOnSnapshots.map((addOn) => addOn.name),
        serviceType: a.serviceType, // ✅ use stored service type
        date: a.date,
        time: a.bookedTime.from, // display "HH:mm" start time
        status: a.status,
        address: a.address
          ? `${a.address.city}, ${a.address.state}, ${a.address.country} ${
              a.address.zipCode || ""
            }`
          : "No address provided",
        estimatedDuration: totalDuration,
        price: totalPrice,
        cleaner: null, // not implemented yet
      };
    });

    // split active vs past
    const activeAppointments = mapped.filter((a) =>
      ["upcoming", "on_the_way", "in_progress"].includes(a.status)
    );

    const pastAppointments = mapped.filter((a) =>
      ["completed", "cancelled"].includes(a.status)
    );

    return apiResponse(
      "Success",
      { activeAppointments, pastAppointments },
      200
    );
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}
