import React from "react";
import apiRequest from "@/app/lib/api-request";
import { blogType } from "@/app/types";
import SingleBlogPage from "../../components/blog-page";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const BlogPage = async ({ params, searchParams }: Props) => {
  const id = (await params).id;
  const adminId = (await searchParams).admin as string | undefined;
  const response = await apiRequest<{ data: { blog: blogType } }>(
    `customer/public/blog/${id}`,
    {
      tag: "fetchPublicBlogPost",
    }
  );

  const blog = response.data.blog;

  return (
    <>
      <SingleBlogPage blog={blog} adminId={adminId} />
      {/* <ServicesOverview admin={adminId} />
      <ContactLocation /> */}
    </>
  );
};

export default BlogPage;
