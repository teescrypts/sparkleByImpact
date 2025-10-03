import { DateTime } from "luxon";
import Appointment from "../models/appointments";

export async function getCompletedAppointmentsForCurrentMonth(
  customerId: string
) {
  const now = DateTime.now().setZone("America/Chicago");
  const startOfMonth = now.startOf("month").toJSDate();
  const endOfMonth = now.endOf("month").toJSDate();

  const count = await Appointment.countDocuments({
    status: "completed",
    customer: customerId,
    datetime: {
      $gte: startOfMonth,
      $lte: endOfMonth,
    },
  });

  return count;
}
