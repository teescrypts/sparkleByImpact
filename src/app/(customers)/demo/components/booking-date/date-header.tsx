"use client";

import { Box, Typography, Alert } from "@mui/material";
import { parseISO, format } from "date-fns";

type DateHeaderProps = {
  dates: { date: string }[];
  currentIndex: number;
  fullZoneName: string | null;
  offset?: string;
  title?: string; // allows overriding "Select Date"
};

export default function DateHeader({
  dates,
  currentIndex,
  fullZoneName,
  offset,
  title = "Select Date",
}: DateHeaderProps) {
  if (!dates[currentIndex]) return null;

  const currentDate = parseISO(dates[currentIndex].date);

  return (
    <Box sx={{ p: 2 }}>
      <div>
        <Typography variant="h3" align="center" sx={{ my: 2 }}>
          {title}
        </Typography>

        {fullZoneName && (
          <Alert
            severity="info"
            sx={{
              mt: 3,
              borderRadius: 2,
            }}
          >
            <Typography variant="body2">
              You’re booking in{" "}
              <strong>
                {fullZoneName} ({offset})
              </strong>
              .
            </Typography>
          </Alert>
        )}

        <Typography variant="h5" align="center">
          {format(currentDate, "MMMM yyyy")}
        </Typography>
      </div>
    </Box>
  );
}
