import React from "react";
import { PackagesPage } from "../../components/packages/packages-page";
import apiRequest from "@/app/lib/api-request";
import { PackageResponse } from "@/app/types";
import { cookies } from "next/headers";

async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const type = (await searchParams)?.type as string | undefined;

  const response = await apiRequest<{
    message: string;
    data: PackageResponse;
  }>(`admin/packages?type=${type ? type : "residential"}`, {
    token,
    tag: "fetchAdminPackages",
    // cache: "force-cache",
  });

  return (
    <div>
      <PackagesPage packages={response.data} />
    </div>
  );
}

export default Page;
