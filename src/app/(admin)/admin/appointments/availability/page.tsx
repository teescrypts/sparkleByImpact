import { AvailabilityManager } from "@/app/(admin)/components/appointments/availability/availability-manager";
import { ServiceContentType } from "@/app/(admin)/components/appointments/availability/service-manager";
import { DaySchedule } from "@/app/(admin)/utils/map-opening-hours";
import apiRequest from "@/app/lib/api-request";
import { cookies } from "next/headers";
import React from "react";

async function Page() {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const response = await apiRequest<{
    message: string;
    data: {
      openingHour: DaySchedule[];
      available: boolean;
      serviceContent: ServiceContentType;
    };
  }>("admin/openings", {
    token,
    tag: "fetchAdminOpenings",
    cache: "force-cache",
  });

  const daySchedule = response.data.openingHour;
  const available = response.data.available;
  const serviceContent = response.data.serviceContent;

  return (
    <div>
      <AvailabilityManager
        serviceContent={serviceContent}
        daySchedule={daySchedule}
        available={available}
      />
    </div>
  );
}

export default Page;
