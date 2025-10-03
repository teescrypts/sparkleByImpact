"use client";

import {
  Typography,
  TextField,
  Button,
  Box,
  Container,
  Card,
  CardContent,
} from "@mui/material";
import { LogIn } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";
import React from "react";

function SignIn({ adminId }: { adminId?: string }) {
  const router = useRouter();
  return (
    <div>
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Card>
          <CardContent>
            <Box>
              <Box display="flex" alignItems="center" gap={1}>
                <LogIn size={22} className="text-primary" />
                <Typography variant="h6" fontWeight="bold">
                  Welcome Back
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Log in to manage your bookings and rewards.
              </Typography>
            </Box>

            <Box>
              <>
                <Box display="flex" flexDirection="column" gap={2}>
                  <TextField label="Email" type="email" fullWidth required />
                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    required
                  />

                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{
                      cursor: "pointer",
                      width: "fit-content",
                      fontWeight: 500,
                    }}
                  >
                    Forgot password?
                  </Typography>
                </Box>

                <Box sx={{ flexDirection: "column", gap: 1 }}>
                  <Box display="flex" justifyContent="end" width="100%">
                    <Button type="submit" variant="contained">
                      Log In
                    </Button>
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    Don’t have an account?{" "}
                    <Button
                      variant="text"
                      size="small"
                      onClick={() =>
                        router.push(
                          adminId
                            ? `/demo/sign-up?admin=${adminId}`
                            : `/demo/sign-up`
                        )
                      }
                    >
                      Sign up
                    </Button>
                  </Typography>
                </Box>
              </>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}

export default SignIn;
