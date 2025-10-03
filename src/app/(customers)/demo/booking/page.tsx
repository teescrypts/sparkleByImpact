import React from "react";
import { BookingWizard } from "../components/booking-wizard";
import { Box } from "@mui/material";
import apiRequest from "@/app/lib/api-request";
import { ServiceAreaType } from "@/app/types";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Page({ searchParams }: Props) {
  const adminId = (await searchParams).admin as string | undefined;

  const response = await apiRequest<{ data: { content: ServiceAreaType } }>(
    `customer/public/booking/service-area?adminId=${adminId}`,
    { tag: "fetchCustomerServiceArea" }
  );

  return (
    <Box sx={{ mt: 5 }}>
      <BookingWizard adminId={adminId} serviceArea={response.data.content} />
    </Box>
  );
}

export default Page;
