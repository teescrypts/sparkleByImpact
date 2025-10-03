"use client";

import { demoLogin } from "@/app/actions";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType } from "@/app/types";
import { Card, Grid, TextField, Typography } from "@mui/material";
import React, { useActionState, useEffect, useState } from "react";

const initialValue: ActionStateType = null;

function DemoLogin() {
  const [state, formAction] = useActionState(demoLogin, initialValue);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (state) {
      if (state?.error) setMessage(state.error);
    }
  }, [state]);

  return (
    <form action={formAction}>
      <Card
        sx={{
          mt: 1,
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Typography variant="subtitle2" color="error" textAlign={"center"}>
              {message}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              required
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              variant="outlined"
              sx={{ borderRadius: 1 }}
            />
          </Grid>
        </Grid>
        <SubmitButton title="LOGIN" isFullWidth={true} />
      </Card>
    </form>
  );
}

export default DemoLogin;
