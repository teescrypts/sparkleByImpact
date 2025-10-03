import React from "react";
import SignIn from "../components/sign-in";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Page({ searchParams }: Props) {
  const adminId = (await searchParams).admin as string | undefined;

  return (
    <div>
      <SignIn adminId={adminId} />
    </div>
  );
}

export default Page;
