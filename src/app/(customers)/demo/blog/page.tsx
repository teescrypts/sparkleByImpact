import React from "react";
import apiRequest from "@/app/lib/api-request";
import Blogs from "../components/blog";
import { blogType } from "@/app/types";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Page({ searchParams }: Props) {
  const adminId = (await searchParams).admin as string | undefined;
  const page = (await searchParams).page as string | undefined;
  const url = adminId
    ? page
      ? `customer/public/blog?adminId=${adminId}&page=${page}`
      : `customer/public/blog?adminId=${adminId}&page=1`
    : page
    ? `customer/public/blog?page=${page}`
    : "customer/public/blog?page=1";

  const response = await apiRequest<{
    data: {
      blogs: blogType[];
      pagination: {
        currentPage: number;
        totalPages: number;
        totalBlogs: number;
      };
    };
  }>(url, { tag: "fetchPublicBlogs" });

  const blogs = response.data.blogs;
  const pagination = response.data.pagination;

  return (
    <div>
      <Blogs adminId={adminId} blogs={blogs} pagination={pagination} />
       {/* <ServicesOverview admin={adminId} /> */}
    </div>
  );
}

export default Page;
