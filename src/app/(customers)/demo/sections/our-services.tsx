"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";
import {
  Home,
  Bed,
  Sparkles,
  Briefcase,
  Coffee,
  Users,
  DoorOpen,
  Building,
} from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

export default function OurServicesPage({
  admin,
}: {
  admin: string | undefined;
}) {
  const router = useRouter();
  const theme = useTheme();

  const residentialServices = [
    {
      title: "Standard Cleaning",
      icon: <Home size={32} />,
      desc: "Routine cleaning to keep your home tidy — dusting, mopping, and vacuuming.",
    },
    {
      title: "Deep Cleaning",
      icon: <Sparkles size={32} />,
      desc: "A top-to-bottom refresh, perfect for seasonal cleaning or special occasions.",
    },
    {
      title: "Move In/Move Out",
      icon: <DoorOpen size={32} />,
      desc: "Start fresh or leave spotless with thorough cleaning of every corner.",
    },
    {
      title: "Airbnb & Rentals",
      icon: <Bed size={32} />,
      desc: "Quick turnovers, fresh linens, and spotless spaces for 5-star stays.",
    },
  ];

  const commercialServices = [
    {
      title: "Offices & Cubicles",
      icon: <Briefcase size={32} />,
      desc: "Dusting, desk cleaning, and sanitizing electronics.",
    },
    {
      title: "Reception Areas",
      icon: <Users size={32} />,
      desc: "A spotless first impression for your clients and guests.",
    },
    {
      title: "Breakrooms & Kitchens",
      icon: <Coffee size={32} />,
      desc: "Fresh counters, sinks, and appliances ready for use.",
    },
    {
      title: "Bathrooms & Hallways",
      icon: <Building size={32} />,
      desc: "Sanitized restrooms and clean, clutter-free hallways.",
    },
  ];

  const renderServiceCard = (
    title: string,
    desc: string,
    icon: React.ReactNode
  ) => (
    <Card
      sx={{
        textAlign: "center",
        p: 4,
        height: "100%",
        borderRadius: 4,
        border: "1px solid rgba(255,255,255,0.2)",
        transition: "all 0.35s",
        "&:hover": {
          transform: "translateY(-8px) scale(1.02)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
        },
      }}
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 3,
          color: "primary.contrastText",
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          "& svg": {
            transition: "transform 0.3s",
          },
          "&:hover svg": {
            transform: "scale(1.2) rotate(6deg)",
          },
        }}
      >
        {icon}
      </Box>
      <CardContent>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {desc}
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      {/* Decorative cursive/abstract background */}
      <Box
        sx={{
          position: "absolute",
          top: "-100px",
          left: "-120px",
          width: "400px",
          height: "400px",
          background: `radial-gradient(circle at center, ${theme.palette.primary.light}, transparent 70%)`,
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-120px",
          right: "-120px",
          width: "500px",
          height: "500px",
          background: `radial-gradient(circle at center, ${theme.palette.primary.light}, transparent 70%)`,
          borderRadius: "50%",
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ py: 12, position: "relative", zIndex: 2 }}>
        {/* Hero Section */}
        <Box textAlign="center" mb={10}>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Professional Cleaning Services
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Dancing Script', cursive",
              color: "primary.main",
              mb: 3,
            }}
          >
            “Sparkle spaces, stress-free living.”
          </Typography>
          <Typography variant="h6" color="text.secondary" mb={4}>
            From sparkling homes to spotless offices — we’ve got you covered.
          </Typography>
          <Button
            onClick={() =>
              router.push(
                admin ? `/demo/booking?admin=${admin}` : `/demo/booking`
              )
            }
            variant="contained"
            size="large"
          >
            Book Your Cleaning
          </Button>
        </Box>

        {/* Residential Section */}
        <Box mb={14}>
          <Typography
            variant="h4"
            fontWeight={700}
            textAlign="center"
            gutterBottom
          >
            Residential Cleaning
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            textAlign="center"
            mb={6}
          >
            A home that feels fresh, organized, and truly yours.
          </Typography>
          <Grid container spacing={4}>
            {residentialServices.map((s, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                {renderServiceCard(s.title, s.desc, s.icon)}
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Decorative separator */}
        <Box
          sx={{
            height: "80px",
            background: `linear-gradient(to right, transparent, ${theme.palette.primary.main}, transparent)`,
            borderRadius: "50%",
            my: 8,
          }}
        />

        {/* Commercial Section */}
        <Box mb={14}>
          <Typography
            variant="h4"
            fontWeight={700}
            textAlign="center"
            gutterBottom
          >
            Commercial Cleaning
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            textAlign="center"
            mb={6}
          >
            A cleaner workplace for happier teams and lasting impressions.
          </Typography>
          <Grid container spacing={4}>
            {commercialServices.map((s, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                {renderServiceCard(s.title, s.desc, s.icon)}
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Final CTA */}
        <Box textAlign="center">
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Ready for a Cleaner Space?
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" mb={4}>
            Book your first cleaning today and experience the sparkle
            difference.
          </Typography>
          <Button
            onClick={() =>
              router.push(
                admin ? `/demo/booking?admin=${admin}` : `/demo/booking`
              )
            }
            variant="contained"
            size="large"
          >
            Book Your Cleaning
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
