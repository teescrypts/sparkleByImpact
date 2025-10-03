"use client";

import Bell from "@/app/icons/untitled-ui/duocolor/bell";
import EventAvailable from "@/app/icons/untitled-ui/duocolor/event-available";
import LayoutAlt02 from "@/app/icons/untitled-ui/duocolor/layout-alt-02";
import Loyalty from "@/app/icons/untitled-ui/duocolor/loyalty";
import Settings from "@/app/icons/untitled-ui/duocolor/settings";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Paper,
  Button,
} from "@mui/material";
import { useRouter } from "nextjs-toploader/app";

const features = [
  {
    icon: <EventAvailable />,
    title: "Online Booking",
    description:
      "Let customers book cleaning appointments 24/7. Easy, fast, and automatic — no missed calls, no lost opportunities.",
  },
  {
    icon: <Loyalty />,
    title: "Loyalty & Referrals",
    description:
      "Reward repeat customers with loyalty points and encourage word-of-mouth with built-in referral tracking.",
  },
  {
    icon: <Bell />,
    title: "Real-time Updates",
    description:
      'Keep customers in the loop with live service updates: "On the way", "Cleaning in progress", and "Job complete".',
  },
  {
    icon: <Settings />,
    title: "Content & Blog",
    description:
      "Share cleaning tips, industry insights, and promotions with a built-in blog that helps you rank on Google.",
  },
  {
    icon: <LayoutAlt02 />,
    title: "All-in-one Dashboard",
    description:
      "Manage bookings, payments, and customer relationships from a single, powerful dashboard — designed to save you time.",
  },
];

export default function FeatureSection() {
  const router = useRouter();
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "background.paper",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container>
        {/* Section Header */}
        <Stack spacing={2} alignItems={"center"} textAlign="center" mb={6}>
          <Typography variant="h2" fontWeight={700}>
            Features that actually grow your business
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 600, color: "text.secondary" }}
            textAlign={"center"}
          >
            Everything you need to attract new customers, retain loyal ones, and
            run your cleaning business smarter. All in one website.
          </Typography>
        </Stack>

        {/* Features Grid */}
        <Grid container spacing={4}>
          {features.map((feature, idx) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  height: "100%",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6,
                  },
                }}
              >
                <Stack spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      bgcolor: "primary.alpha12",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "primary.main",
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", lineHeight: 1.6 }}
                  >
                    {feature.description}
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* CTA Button */}
        <Stack alignItems="center" mt={8}>
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 999,
              fontWeight: 600,
              textTransform: "none",
              fontSize: "1rem",
            }}
            onClick={() => router.push("/sign-up")}
          >
            Explore Features Live
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
