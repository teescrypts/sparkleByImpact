"use client";

import { useCallback, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Switch,
  Button,
  Chip,
  Grid,
  Box,
  Container,
  Breadcrumbs,
  Stack,
  Link,
  FormControlLabel,
} from "@mui/material";
import { Calendar, Plus } from "lucide-react";
import { TimeSlot, TimeSlotManager } from "./time-lot-manager";
import { ServiceAreaManager, ServiceContentType } from "./service-manager";
import { RouterLink } from "@/app/components/router-link";
import { updateAvailability } from "@/app/actions";
import notify from "@/app/utils/toast";
import { TimeSlotDialog } from "./time-slot-dialogue";

export interface DaySchedule {
  day: string;
  enabled: boolean;
  timeSlots: TimeSlot[];
}

export function AvailabilityManager({
  daySchedule,
  available,
  serviceContent,
}: {
  daySchedule: DaySchedule[];
  available: boolean;
  serviceContent: ServiceContentType;
}) {
  const [message, setMessage] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dayName, setDayName] = useState("");

  const handleClose = useCallback(() => {
    setIsDialogOpen(false);
  }, []);

  return (
    <Container maxWidth="xl" sx={{ my: 5 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Availability Management
          </Typography>
          <Stack sx={{ mb: 2 }}>
            <Breadcrumbs separator="›" aria-label="breadcrumb">
              <Link
                underline="hover"
                color="inherit"
                sx={{ cursor: "pointer" }}
                component={RouterLink}
                href={"/admin/appointments"}
              >
                Appointments
              </Link>
              <Typography color="text.primary">Manage availability</Typography>
            </Breadcrumbs>
          </Stack>
        </Box>

        <FormControlLabel
          label="Available"
          control={
            <Switch
              checked={available}
              onChange={async () => {
                const result = await updateAvailability(
                  available ? "unavailable" : "available"
                );

                if (result?.error) setMessage(result.error);
                if (result?.message) notify(result.message);
              }}
            />
          }
        />
      </Box>

      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}

      <Grid container spacing={3}>
        {/* Weekly Schedule */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card>
            <CardHeader
              title={
                <Box display="flex" alignItems="center" gap={1}>
                  <Calendar
                    size={20}
                    strokeWidth={2}
                    color="var(--mui-palette-primary-main)"
                  />
                  <Typography variant="h6">Weekly Schedule</Typography>
                </Box>
              }
            />
            <CardContent>
              {daySchedule.map((day) => (
                <Box
                  key={day.day}
                  sx={{
                    mb: 2,
                    p: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                  }}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="subtitle1">{day.day}</Typography>
                      {!day.enabled && (
                        <>
                          <Chip
                            size="small"
                            label="Closed"
                            color="default"
                            variant="outlined"
                          />

                          <Button
                            size="small"
                            startIcon={<Plus size={14} />}
                            onClick={() => {
                              setDayName(day.day);
                              setIsDialogOpen(true);
                            }}
                          >
                            Add Slot
                          </Button>
                        </>
                      )}
                    </Box>
                  </Box>

                  {day.enabled && (
                    <TimeSlotManager
                      dayName={day.day}
                      timeSlots={day.timeSlots}
                      setMessage={setMessage}
                    />
                  )}
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Service Areas & Quick Stats */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <ServiceAreaManager content={serviceContent} />

          <Card
            sx={{
              mt: 3,
              background: "linear-gradient(135deg, #1976d2, #42a5f5)",
              color: "#fff",
            }}
          >
            <CardContent>
              <Box textAlign="center">
                <Typography variant="h4">
                  {daySchedule.filter((d) => d.enabled).length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Active Days
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {dayName && (
        <TimeSlotDialog
          open={isDialogOpen}
          onClose={handleClose}
          dayName={dayName}
        />
      )}
    </Container>
  );
}
