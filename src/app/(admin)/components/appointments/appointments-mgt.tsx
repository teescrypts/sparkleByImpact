"use client";

import FormatList from "@/app/icons/untitled-ui/duocolor/format-list";
import {
  Stack,
  Typography,
  ToggleButtonGroup,
  Tooltip,
  ToggleButton,
  SvgIcon,
  Button,
  useMediaQuery,
  useTheme,
  Box,
  Container,
} from "@mui/material";
import { Calendar as LucudeCalendar } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useRouter } from "nextjs-toploader/app";
import { AppointmentListType, ListView } from "./list-view";
import { AppointmentEvent } from "@/app/types";
import Calendar from "../calendar/calendar";
import { TodayStats } from "../../admin/appointments/page";

function AppointmentMgt({
  view,
  calendarEvents,
  appointmentData,
  todayStats,
}: {
  view: "list" | "calendar";
  calendarEvents?: AppointmentEvent[];
  appointmentData?: AppointmentListType[];
  todayStats?: TodayStats;
}) {
  const router = useRouter();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleViewChange = (
    _event: React.MouseEvent<HTMLElement>,
    newView: "calendar" | "list" | null
  ) => {
    if (newView !== null) {
      if (newView === "calendar") {
        router.push(`/admin/appointments?view=calendar`);
      } else {
        router.push(`/admin/appointments`);
      }
    }
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        py: 8,
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={2}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
          >
            <Typography variant="h4">Appointment</Typography>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              flexWrap="wrap"
            >
              {/* View Toggle */}
              {isSmallScreen ? (
                // Icon-only version for mobile
                <ToggleButtonGroup
                  value={view}
                  exclusive
                  onChange={handleViewChange}
                  size="small"
                  color="primary"
                >
                  <Tooltip title="List View">
                    <ToggleButton value="list">
                      <FormatList />
                    </ToggleButton>
                  </Tooltip>
                  <Tooltip title="Calendar View">
                    <ToggleButton value="calendar">
                      <LucudeCalendar />
                    </ToggleButton>
                  </Tooltip>
                </ToggleButtonGroup>
              ) : (
                // Full label version for larger screens
                <ToggleButtonGroup
                  value={view}
                  exclusive
                  onChange={handleViewChange}
                  size="small"
                  color="primary"
                  sx={{
                    backgroundColor: "background.paper",
                    borderRadius: 1,
                    boxShadow: 1,
                  }}
                >
                  <ToggleButton value="list">
                    <SvgIcon sx={{ mr: 1 }}>
                      <FormatList />
                    </SvgIcon>
                    List View
                  </ToggleButton>
                  <ToggleButton value="calendar">
                    <SvgIcon sx={{ mr: 1 }}>
                      <LucudeCalendar />
                    </SvgIcon>
                    Calendar View
                  </ToggleButton>
                </ToggleButtonGroup>
              )}

              {/* Availability Button */}

              <Link href="/admin/appointments/availability" passHref>
                <Button
                  variant="contained"
                  size={isSmallScreen ? "small" : "medium"}
                >
                  Availability
                </Button>
              </Link>
            </Stack>
          </Stack>

          {view === "calendar" ? (
            <Calendar events={calendarEvents!} />
          ) : (
            <ListView todayStats={todayStats!} appointments={appointmentData!} />
          )}
        </Stack>
      </Container>
    </Box>
  );
}

export default AppointmentMgt;
