import React from "react";
import { AddOnsPage } from "../../components/add-ons/add-on-page";
import { cookies } from "next/headers";
import apiRequest from "@/app/lib/api-request";
import { AddonType } from "@/app/types";

async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const category = (await searchParams)?.category as
    | "residential"
    | "commercial"
    | undefined;

  const response = await apiRequest<{
    message: string;
    data: { addOns: AddonType[] };
  }>(`admin/add-ons?category=${category ? category : "residential"}`, {
    token,
    tag: "fetchAdminAddons",
    // cache: "force-cache",
  });

  return (
    <div>
      <AddOnsPage
        category={category ? category : "residential"}
        addOns={response.data.addOns}
      />
    </div>
  );
}

export default Page;
