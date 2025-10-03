"use client";

import { useState } from "react";
import { Copy, Share2, Check, Calendar } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import notify from "@/app/utils/toast";
import {
  CustomerDataType,
  useUserData,
} from "@/app/guards/customer-auth-guard";

interface ReferralSectionProps {
  pointsForThreshold: number;
  minAppointmentsPerMonth: number;
  pointsPerReferral: number;
}

export const ReferralSection = ({
  minAppointmentsPerMonth,
  pointsForThreshold,
  pointsPerReferral,
}: ReferralSectionProps) => {
  const [copied, setCopied] = useState(false);
  const theme = useTheme();
  const user = useUserData() as CustomerDataType;
  const refCode = user.refCode;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const referralLink = `${baseUrl}/demo/sign-up?refCode=${refCode}&admin=${user.admin}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      notify("Referral link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      notify("Failed to copy link");
    }
  };

  return (
    <Card
      sx={{
        boxShadow: theme.shadows[3],
        transition: "box-shadow 0.3s ease",
        "&:hover": { boxShadow: theme.shadows[6] },
        borderRadius: 2,
      }}
    >
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1}>
            <Share2 className="h-5 w-5" color={theme.palette.primary.main} />
            <Typography variant="h6" fontWeight={600}>
              Earn Rewards Points
            </Typography>
          </Box>
        }
      />

      <CardContent>
        {/* --- Referral Rewards --- */}
        <Box
          sx={{
            bgcolor: theme.palette.action.hover,
            p: 2.5,
            borderRadius: 2,
            mb: 3,
          }}
        >
          <Typography variant="subtitle1" fontWeight="600" mb={1}>
            Refer Friends & Earn
          </Typography>
          <Typography variant="body2" mb={2}>
            Share your unique link and earn{" "}
            <Typography component="span" fontWeight="bold">
              {pointsPerReferral} points
            </Typography>{" "}
            for each friend who books and completes their first cleaning.
          </Typography>

          <Box display="flex" gap={1}>
            <TextField
              value={referralLink}
              size="small"
              fullWidth
              slotProps={{ input: { readOnly: true } }}
            />
            <Button
              onClick={copyToClipboard}
              variant={copied ? "contained" : "outlined"}
              size="small"
              sx={{ flexShrink: 0, whiteSpace: "nowrap" }}
              startIcon={copied ? <Check size={16} /> : <Copy size={16} />}
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* --- Booking Milestone Rewards --- */}
        <Box
          sx={{
            bgcolor: theme.palette.action.hover,
            p: 2.5,
            borderRadius: 2,
          }}
        >
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <Calendar size={18} color={theme.palette.primary.main} />
            <Typography variant="subtitle1" fontWeight="600">
              Book & Earn
            </Typography>
          </Box>

          <Typography variant="body2">
            Earn{" "}
            <Typography component="span" fontWeight="bold">
              {pointsForThreshold} bonus points
            </Typography>{" "}
            when you complete{" "}
            <Typography component="span" fontWeight="bold">
              {minAppointmentsPerMonth} or more appointments
            </Typography>{" "}
            in a single month.
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
