"use client";

import { Sparkles, Plus } from "lucide-react";

import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Stack,
  useTheme,
} from "@mui/material";
import { Appointment, AppointmentCard } from "./appointment-card";
import { useRouter } from "nextjs-toploader/app";
import {
  CustomerDataType,
  useUserData,
} from "@/app/guards/customer-auth-guard";

export default function Appointments({
  activeAppointments,
  pastAppointments,
}: {
  activeAppointments: Appointment[];
  pastAppointments: Appointment[];
}) {
  const theme = useTheme();
  const router = useRouter();
  const user = useUserData() as CustomerDataType;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Header */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          color: theme.palette.primary.contrastText,
          py: 6,
        }}
      >
        <Container>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                My Appointments
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.85 }}>
                Manage your cleaning service bookings
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<Plus size={18} />}
              onClick={() => router.push(`/demo/booking?admin=${user.admin}`)}
            >
              Book New Service
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        {/* Active Appointments */}
        {activeAppointments.length > 0 && (
          <Box mb={8}>
            <Stack direction="row" alignItems="center" spacing={1} mb={4}>
              <Sparkles size={20} color={theme.palette.primary.main} />
              <Typography variant="h5" fontWeight="600">
                Active Appointments
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              {activeAppointments.map((appointment) => (
                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={appointment.id}>
                  <AppointmentCard
                    appointment={appointment}
                    // onBookAgain={() => {}}
                    // onReschedule={() => {}}
                    // onCancel={() => {}}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Past Appointments */}
        <Box>
          <Typography variant="h5" fontWeight="600" mb={4}>
            Past Appointments
          </Typography>
          <Grid container spacing={3}>
            {pastAppointments.map((appointment) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={appointment.id}>
                <AppointmentCard
                  appointment={appointment}
                  // onBookAgain={() => {}}
                  // onReschedule={() => {}}
                  // onCancel={() => {}}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Empty State */}
        {pastAppointments.length === 0 && activeAppointments.length === 0 && (
          <Box textAlign="center" py={12}>
            <Sparkles
              size={48}
              color={theme.palette.text.secondary}
              style={{ marginBottom: 16 }}
            />
            <Typography variant="h6" fontWeight="600" gutterBottom>
              No appointments yet
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={4}>
              Ready to get your space sparkling clean?
            </Typography>
            <Button
              onClick={() => router.push(`/demo/booking?admin=${user.admin}`)}
              variant="contained"
              startIcon={<Plus size={18} />}
            >
              Book Your First Service
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}
