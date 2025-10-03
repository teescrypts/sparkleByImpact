"use client";

import { Box } from "@mui/material";
import React, { ReactNode } from "react";

function TopBarBox({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        py: 3,
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        bgcolor: "background.paper",
      }}
    >
      {children}
    </Box>
  );
}

export default TopBarBox;
