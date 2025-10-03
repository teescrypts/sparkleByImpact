import React from "react";
import Appointments from "../components/bookings/appointments";
import apiRequest from "@/app/lib/api-request";
import { cookies } from "next/headers";
import { Appointment } from "../components/bookings/appointment-card";

async function Page() {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  const response = await apiRequest<{
    message: string;
    data: {
      activeAppointments: Appointment[];
      pastAppointments: Appointment[];
    };
  }>(`customer/private/appointments`, {
    token,
    // cache: "force-cache",
    tag: "fetchCustomerApt",
  });

  return (
    <div>
      <Appointments
        activeAppointments={response.data.activeAppointments}
        pastAppointments={response.data.pastAppointments}
      />
    </div>
  );
}

export default Page;
