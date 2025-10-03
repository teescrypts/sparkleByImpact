import React from "react";
import { LoyaltyPage } from "../../components/loyalty/reward-page";
import { cookies } from "next/headers";
import apiRequest from "@/app/lib/api-request";
import { SettingsType } from "@/app/types";

async function Page() {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const response = await apiRequest<{
    message: string;
    data: { settings: SettingsType; pendingRedeemedPoints: number };
  }>(`admin/loyalty`, {
    token,
    tag: "fetchAdminSettings",
    // cache: "force-cache",
  });

  return (
    <div>
      <LoyaltyPage
        pendingRedeemedPoints={response.data.pendingRedeemedPoints}
        settings={response.data.settings}
      />
    </div>
  );
}

export default Page;
