"use client";

import { Box } from "@mui/material";
import React, { ReactNode } from "react";

function FooterBox({ children }: { children: ReactNode }) {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        bgcolor: "background.paper",
        textAlign: "center",
      }}
    >
      {children}
    </Box>
  );
}

export default FooterBox;
