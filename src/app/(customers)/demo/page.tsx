import React from "react";
import HomePage from "./sections/hero";
import ServicesSection from "./sections/our-services";
import TestimonialsSection from "./sections/testimonial";
import apiRequest from "@/app/lib/api-request";
import { BlogPostResponse } from "@/app/types";
import LatestBlogs from "./sections/latest-blog-section";
import AboutUsSection from "./sections/about";

async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const adminId = (await searchParams).admin as string | undefined;

  const response = await apiRequest<{
    data: { latestBlogs: BlogPostResponse[] };
  }>(`customer/public/home?adminId=${adminId}`, {
    tag: "fetchPublicHomeData",
    cache: "force-cache",
  });

  const blogs = response.data.latestBlogs;

  return (
    <>
      <HomePage admin={adminId} />
      <AboutUsSection admin={adminId} />
      <ServicesSection admin={adminId}/>
      <LatestBlogs blogs={blogs} adminId={adminId} />
      <TestimonialsSection />
    </>
  );
}

export default Page;
