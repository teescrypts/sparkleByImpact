import React from "react";
import AppointmentMgt from "../../components/appointments/appointments-mgt";
import { cookies } from "next/headers";
import apiRequest from "@/app/lib/api-request";
import { getDateRange } from "@/app/utils/get-date-range";
import { DateTime } from "luxon";
import { AppointmentEvent } from "@/app/types";
import { AppointmentListType } from "../../components/appointments/list-view";

export interface TodayStats {
  totalToday: number;
  inProgress: number;
  completed: number;
  revenue: number;
}

/* -------------------------- Helper Functions -------------------------- */
async function fetchCalendarAppointments(
  token: string | undefined,
  params: Record<string, string | string[] | undefined>
) {
  const timeZone = "America/New_York";
  const today = DateTime.now().setZone(timeZone).startOf("day").toJSDate();
  const { start, end } = getDateRange("timeGridWeek", today);

  const queryStart = params.start as string | undefined;
  const queryEnd = params.end as string | undefined;

  const url = `admin/appointments?viewType=calendar&start=${encodeURIComponent(
    queryStart || start
  )}&end=${encodeURIComponent(queryEnd || end)}`;

  const response = await apiRequest<{
    data: { appointments: AppointmentEvent[] };
  }>(url, { token, tag: "fetchAdminApt" });

  return response.data.appointments;
}

async function fetchListAppointments(token: string | undefined) {
  const response = await apiRequest<{
    data: {
      appointments: AppointmentListType[];
      todayStats: TodayStats;
    };
  }>(`admin/appointments`, { token, tag: "fetchAdminAppointments" });

  return {
    appointments: response.data.appointments,
    todayStats: response.data.todayStats,
  };
}

async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const params = await searchParams;
  const calendarView = params.view === "calendar" ? true : false;

  if (calendarView) {
    const appointments = await fetchCalendarAppointments(token, params);
    return <AppointmentMgt view="calendar" calendarEvents={appointments} />;
  }

  const { appointments, todayStats } = await fetchListAppointments(token);

  return (
    <div>
      <AppointmentMgt
        view={"list"}
        appointmentData={appointments}
        todayStats={todayStats}
      />
    </div>
  );
}

export default Page;
