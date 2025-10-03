"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { LogIn, CheckCircle } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

interface LoginModalProps {
  children: React.ReactNode;
  adminId: string | undefined;
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

interface LoginData {
  email: string;
  password: string;
}

export const LoginModal = ({
  children,
  adminId,
  open,
  onClose,
  onOpen,
}: LoginModalProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter both email and password.");
      return;
    }

    setIsSubmitted(true);

    // Simulate login
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      setFormData({ email: "", password: "" });
    }, 2500);
  };

  const handleInputChange = (field: keyof LoginData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const router = useRouter();

  return (
    <>
      <span onClick={onOpen} style={{ cursor: "pointer" }}>
        {children}
      </span>

      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <LogIn size={22} className="text-primary" />
            <Typography variant="h6" fontWeight="bold">
              Welcome Back
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Log in to manage your bookings and rewards.
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          {isSubmitted ? (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              textAlign="center"
              py={6}
              gap={2}
            >
              <CheckCircle size={60} color="green" className="animate-pulse" />
              <Typography variant="h6">Login Successful!</Typography>
              <Typography color="text.secondary">
                Redirecting you to your dashboard...
              </Typography>
            </Box>
          ) : (
            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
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
                  onClick={() => alert("Forgot Password flow")}
                >
                  Forgot password?
                </Typography>
              </Box>

              <DialogActions sx={{ flexDirection: "column", gap: 1 }}>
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
              </DialogActions>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
