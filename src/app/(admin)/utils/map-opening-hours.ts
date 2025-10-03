import { IOpeningHour } from "@/app/models/openings";
import { convertToAmPmFormat } from "@/app/utils/convert-to-am-pm";

export interface UISlot {
  id: string;
  start: string;
  end: string;
  enabled: boolean;
}

export interface DaySchedule {
  day: string;
  enabled: boolean;
  timeSlots: UISlot[];
}

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export function mapOpeningHoursToSchedule(data: IOpeningHour): DaySchedule[] {
  return DAYS.map((day) => {
    const slots = data[day] || [];

    return {
      day: capitalize(day), // "monday" → "Monday"
      enabled: slots.length > 0,
      timeSlots: slots.map((slot) => ({
        id: slot._id!,
        start: convertToAmPmFormat(slot.from),
        end: convertToAmPmFormat(slot.to),
        enabled: true,
      })),
    };
  });
}

function capitalize(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
