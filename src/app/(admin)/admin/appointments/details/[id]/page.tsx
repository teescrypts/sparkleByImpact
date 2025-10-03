import { AppointmentDetails } from "@/app/(admin)/components/appointments/appointment-details";
import { AppointmentListType } from "@/app/(admin)/components/appointments/list-view";
import { RouterLink } from "@/app/components/router-link";
import apiRequest from "@/app/lib/api-request";
import {
  Box,
  Breadcrumbs,
  Container,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { cookies } from "next/headers";
import React from "react";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const response = await apiRequest<{
    data: { appointment: AppointmentListType };
  }>(`admin/appointments/${id}`, {
    token,
    tag: "fetchAdminSingleApt",
  });

  const appt = response.data.appointment;

  return (
    <div>
      {" "}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" spacing={4}>
              <div>
                <Typography variant="h4">Appointment Details</Typography>
                <Stack sx={{ mb: 2 }}>
                  <Breadcrumbs separator="›" aria-label="breadcrumb">
                    <Link
                      underline="hover"
                      color="inherit"
                      sx={{ cursor: "pointer" }}
                      component={RouterLink}
                      href={"/admin/appointments?view=calendar"}
                    >
                      Appointments
                    </Link>
                    <Typography color="text.primary">Details</Typography>
                  </Breadcrumbs>
                </Stack>
              </div>
            </Stack>
            <AppointmentDetails appointment={appt} />
          </Stack>
        </Container>
      </Box>
    </div>
  );
}

export default page;
