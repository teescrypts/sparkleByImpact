"use client"

import { Box } from "@mui/material";
import React, { ReactNode } from "react";

function FooterBox({ children }: { children: ReactNode }) {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        mt: 6,
        background: (theme) => theme.palette.background.paper,
      }}
    >
      {children}
    </Box>
  );
}

export default FooterBox;
