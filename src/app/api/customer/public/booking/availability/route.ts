import apiResponse from "@/app/lib/api-response";
import Appointment from "@/app/models/appointments";
import OpeningHour, { IOpeningHour } from "@/app/models/openings";
import getAdmin from "@/app/utils/get-admin";
import { DateTime, Interval } from "luxon";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const admin = await getAdmin(req);
    if (!admin) {
      return apiResponse(
        "We are still setting up. Please try again later",
        null,
        400
      );
    }

    const openingHours = await OpeningHour.findOne({
      admin,
      availability: "available",
    });

    if (!openingHours) {
      return apiResponse(
        "We're still getting things ready—please check back later",
        null,
        200
      );
    }

    // remmber to fetch from opening hours
    const paddingBefore = 15;
    const paddingAfter = 15;

    const leadTimeHours = 24;
    const timeZone = "America/Chicago";

    const searchParams = req.nextUrl.searchParams;
    const durationInMinutesRaw = searchParams.get("durationInMinutes");
    const startDateParam =
      searchParams.get("startDate") === "undefined"
        ? undefined
        : searchParams.get("startDate");

    if (!durationInMinutesRaw) {
      return apiResponse(
        "Invalid Operation. duration in minutes is required",
        null,
        400
      );
    }

    const durationInMinutes = Number(durationInMinutesRaw);

    const startDate = startDateParam
      ? DateTime.fromISO(startDateParam, { zone: timeZone })
      : DateTime.now().setZone(timeZone).plus({ hours: leadTimeHours });

    const endDate = startDate.plus({ days: 7 });

    // fetch existing appointments except completed and cancelled
    const appointments = await Appointment.find({
      admin,
      status: { $nin: ["completed", "cancelled"] },
      date: { $gte: startDate.toISODate(), $lte: endDate.toISODate() },
    }).select("date bookedTime paddingBefore paddingAfter");

    const availability = [];

    for (
      let day = startDate.startOf("day");
      day < endDate;
      day = day.plus({ days: 1 })
    ) {
      const dayName = day.toFormat("cccc").toLowerCase();
      const timeSlots = openingHours[dayName as keyof IOpeningHour];

      if (!timeSlots || timeSlots.length === 0) {
        availability.push({ date: day.toISODate(), slots: [] });
        continue;
      }

      const dailyAvailability: string[] = [];

      for (const slot of timeSlots) {
        const slotStart = DateTime.fromISO(`${day.toISODate()}T${slot.from}`, {
          zone: timeZone,
        });
        const slotEnd = DateTime.fromISO(`${day.toISODate()}T${slot.to}`, {
          zone: timeZone,
        });

        let currentStart = slotStart;

        while (currentStart.plus({ minutes: durationInMinutes }) <= slotEnd) {
          const proposedInterval = Interval.fromDateTimes(
            currentStart,
            currentStart.plus({ minutes: durationInMinutes })
          );

          const isConflict = appointments.some((appointment) => {
            const appointmentStart = DateTime.fromISO(
              `${appointment.date}T${appointment.bookedTime.from}`,
              { zone: timeZone }
            ).minus({ minutes: paddingBefore || 0 });

            const appointmentEnd = DateTime.fromISO(
              `${appointment.date}T${appointment.bookedTime.to}`,
              { zone: timeZone }
            ).plus({ minutes: paddingAfter || 0 });

            const appointmentInterval = Interval.fromDateTimes(
              appointmentStart,
              appointmentEnd
            );

            return proposedInterval.overlaps(appointmentInterval);
          });

          if (!isConflict) {
            dailyAvailability.push(currentStart.toFormat("HH:mm"));
          }

          currentStart = currentStart.plus({ minutes: 15 });
        }
      }

      availability.push({
        date: day.toISODate(),
        slots: dailyAvailability,
      });
    }

    const initialRequest = !startDateParam;

    return apiResponse(
      "Success",
      {
        availability,
        timeZone,
        nextStartDate: initialRequest
          ? endDate.plus({ days: 1 }).toISODate() // first load, skip last day
          : endDate.toISODate(), // subsequent loads, normal behavior
      },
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
