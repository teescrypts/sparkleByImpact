import React from "react";
import AboutUsSection from "../sections/about";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Page({ searchParams }: Props) {
   const adminId = (await searchParams).admin as string | undefined;

  return (
    <div>
      <AboutUsSection admin={adminId} />
    </div>
  );
}

export default Page;
