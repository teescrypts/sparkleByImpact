import RewardRedemptionPage, {
  RedemptionType,
} from "@/app/(admin)/components/loyalty/redeemed-points";
import apiRequest from "@/app/lib/api-request";
import { cookies } from "next/headers";
import React from "react";

async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const status = (await searchParams)?.status as
    | "pending"
    | "approved"
    | "rejected"
    | undefined;

  const url = status
    ? `admin/loyalty/reward/redeem-reward?status=${status}`
    : `admin/loyalty/reward/redeem-reward?status=${"pending"}`;

  const response = await apiRequest<{
    data: { redemptions: RedemptionType[] };
  }>(url, { token, tag: "fetchAdminReward" });

  return (
    <div>
      <RewardRedemptionPage
        currentTab={status ? status : "pending"}
        redemptions={response.data.redemptions}
      />
    </div>
  );
}

export default Page;
