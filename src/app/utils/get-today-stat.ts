import { DateTime } from "luxon";
import Appointment from "../models/appointments";

export async function getTodayStats() {
  // Get start & end of today in your target timezone
  const startOfDay = DateTime.now()
    .setZone("America/New_York")
    .startOf("day")
    .toJSDate();
  const endOfDay = DateTime.now()
    .setZone("America/New_York")
    .endOf("day")
    .toJSDate();

  // Build query
  const todayAppointments = await Appointment.find({
    datetime: { $gte: startOfDay, $lte: endOfDay },
  });

  // Compute counts
  const totalToday = todayAppointments.length;
  const inProgress = todayAppointments.filter(
    (a) => a.status === "in_progress"
  ).length;
  const completed = todayAppointments.filter(
    (a) => a.status === "completed"
  ).length;

  // Revenue = packageSnapshot.price + addOnSnapshots.price[]
  const revenue = todayAppointments.reduce((sum, apt) => {
    const pkgPrice = apt.packageSnapshot?.price || 0;
    const addOnTotal =
      apt.addOnSnapshots?.reduce((acc, addOn) => acc + addOn.price, 0) || 0;
    return sum + pkgPrice + addOnTotal;
  }, 0);

  return {
    totalToday,
    inProgress,
    completed,
    revenue,
  };
}
