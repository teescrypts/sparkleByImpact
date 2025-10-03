// utils/getBookedTime.ts
import { DateTime } from "luxon";

export function getBookedTime(
  date: string, // "YYYY-MM-DD"
  slot: string, // "HH:mm"
  durationInMinutes: number,
  timeZone: string = "America/Chicago"
): { from: string; to: string } {
  const start = DateTime.fromISO(`${date}T${slot}`, { zone: timeZone });
  const end = start.plus({ minutes: durationInMinutes });

  return {
    from: start.toFormat("HH:mm"),
    to: end.toFormat("HH:mm"),
  };
}
