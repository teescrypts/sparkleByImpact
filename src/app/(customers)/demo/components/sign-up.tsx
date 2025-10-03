"use client";

import { useActionState, useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Grid,
  Paper,
} from "@mui/material";
import { Sparkles } from "lucide-react";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType } from "@/app/types";
import { SignUp } from "@/app/actions";
import { useRouter } from "nextjs-toploader/app";

const initialState: ActionStateType = null;

export default function SignUpPage({
  adminId,
  refCode,
}: {
  adminId: string | undefined;
  refCode: string | undefined;
}) {
  const [state, formAction] = useActionState(SignUp, initialState);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (state) {
      if (state.error) setMessage(state.error);

      if (state.message) router.push(`/demo/dashboard/bookings`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Sparkles size={22} className="text-primary" />
          <Typography variant="h5" fontWeight="bold">
            Join CleanPro Services
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" mb={4}>
          Get started with professional cleaning services tailored to your
          needs.
        </Typography>

        <form action={formAction}>
          {adminId && <input name="adminId" defaultValue={adminId} hidden />}
          {refCode && <input name="refCode" defaultValue={refCode} hidden />}
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="First Name" fullWidth required name="fname" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Last Name" fullWidth required name="lname" />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Email"
                type="email"
                fullWidth
                required
                name="email"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Phone Number"
                type="tel"
                fullWidth
                required
                name="phone"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Password"
                type="password"
                fullWidth
                required
                name="password"
                autoComplete="new-password"
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Confirm Password"
                type="password"
                fullWidth
                required
                name="cPassword"
              />
            </Grid>
          </Grid>

          {message && (
            <Typography color="error" variant="subtitle2" textAlign={"center"}>
              {message}
            </Typography>
          )}
          <SubmitButton title="Sign up" isFullWidth={true} />
        </form>
      </Paper>
    </Container>
  );
}
