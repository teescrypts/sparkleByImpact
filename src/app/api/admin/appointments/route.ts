import { NextRequest, NextResponse } from "next/server";
import "@/app/models/customer"; // registers "Customer"
import Appointment, { IAppointment } from "@/app/models/appointments";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import {
  mapAppointmentToCalendar,
  mapAppointmentToUI,
} from "@/app/utils/map-appointment";
import { FilterQuery } from "mongoose";
import { getTodayStats } from "@/app/utils/get-today-stat";

export async function GET(req: NextRequest) {
  try {
    const authResponse = await authMiddleware(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const admin = authResponse;
    if (!admin)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const searchParams = req.nextUrl.searchParams;
    const start = searchParams.get("start");
    const end = searchParams.get("end");
    const viewType = searchParams.get("viewType");

    const query: FilterQuery<IAppointment> = { admin: admin._id };

    if (viewType === "calendar") {
      if (start && end) {
        query.datetime = {
          $gte: new Date(start),
          $lte: new Date(end),
        };
      }

      const appointments = await Appointment.find(query).populate({
        path: "customer",
        select: "fname lname email phone",
      });

      const mapped = appointments.map((apt: IAppointment) =>
        mapAppointmentToCalendar(apt)
      );

      return apiResponse("success", { appointments: mapped }, 200);
    } else {
      // Fetch all appointments and populate customer info

      const todayStats = await getTodayStats();

      const appointments = await Appointment.find({ admin: admin._id })
        .populate("customer", "name phone email fname lname")
        .sort({ datetime: +1 })
        .lean();

      const mapped = appointments.map((a: IAppointment) =>
        mapAppointmentToUI(a)
      );

      return apiResponse("Success", { appointments: mapped, todayStats }, 200);
    }
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "Something went wrong",
      null,
      500
    );
  }
}
