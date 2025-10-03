import React from "react";
import SignUpPage from "../components/sign-up";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Page({ searchParams }: Props) {
  const adminId = (await searchParams).admin as string | undefined;
  const refCode = (await searchParams).refCode as string | undefined;

  return (
    <div>
      <SignUpPage adminId={adminId} refCode={refCode} />
    </div>
  );
}

export default Page;
