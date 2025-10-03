"use client";

import React, { ReactNode } from "react";
import TopLoader from "@/app/components/top-loader";
import CustomThemeProvider from "@/app/components/custom-theme-provider";
import VerticalLayout from "./vertical-layout";

function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <CustomThemeProvider>
      <VerticalLayout navColor="blend-in">
        <TopLoader />

        {children}
      </VerticalLayout>
    </CustomThemeProvider>
  );
}

export default DashboardLayout;
