import React from "react";
import LoyaltyManagement from "../components/loyalty/loyalty";
import { cookies } from "next/headers";
import apiRequest from "@/app/lib/api-request";
import { ILoyaltyResponse } from "@/app/types";

async function Page() {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  const response = await apiRequest<{
    message: string;
    data: ILoyaltyResponse;
  }>(`customer/private/loyalty`, {
    token,
    // cache: "force-cache",
    tag: "fetchCustomerLoyalty",
  });

  return (
    <div>
      <LoyaltyManagement
        settings={response.data.loyaltySetting}
        balance={response.data.loyaltyBalance}
      />
    </div>
  );
}

export default Page;
