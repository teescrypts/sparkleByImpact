// utils/checkSlotAvailability.ts
import Appointment from "@/app/models/appointments";
import { DateTime, Interval } from "luxon";
import mongoose from "mongoose";

export async function checkSlotAvailability(
  adminId: mongoose.Types.ObjectId,
  date: string, // "YYYY-MM-DD"
  slot: string, // "HH:mm"
  durationInMinutes: number
): Promise<boolean> {
  const paddingBefore = 15;
  const paddingAfter = 15;
  const timeZone = "America/Chicago";

  // Construct the proposed interval
  const proposedStart = DateTime.fromISO(`${date}T${slot}`, { zone: timeZone });
  const proposedEnd = proposedStart.plus({ minutes: durationInMinutes });

  const proposedInterval = Interval.fromDateTimes(proposedStart, proposedEnd);

  // Fetch all non-cancelled/non-completed appointments for that day
  const appointments = await Appointment.find({
    admin: adminId,
    status: { $nin: ["completed", "cancelled"] },
    date,
  }).select("date bookedTime");

  for (const appointment of appointments) {
    const appointmentStart = DateTime.fromISO(
      `${appointment.date}T${appointment.bookedTime.from}`,
      { zone: timeZone }
    ).minus({ minutes: paddingBefore });

    const appointmentEnd = DateTime.fromISO(
      `${appointment.date}T${appointment.bookedTime.to}`,
      { zone: timeZone }
    ).plus({ minutes: paddingAfter });

    const appointmentInterval = Interval.fromDateTimes(
      appointmentStart,
      appointmentEnd
    );

    if (proposedInterval.overlaps(appointmentInterval)) {
      return false; // conflict found
    }
  }

  return true; // no conflicts
}
