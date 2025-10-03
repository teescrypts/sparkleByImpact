"use client";

import Star from "@/app/icons/untitled-ui/duocolor/star";
import {
  Box,
  Typography,
  Button,
  Grid,
  useTheme,
  Paper,
  SvgIcon,
  Container,
} from "@mui/material";
import { motion } from "framer-motion";
import { ShieldIcon, SparklesIcon, Timer } from "lucide-react";
import Image from "next/image";
import { useRouter } from "nextjs-toploader/app";
import { useEffect } from "react";

const heroImage = "/images/bg-image.png"; // replace with your image path

export default function HeroSection({ admin }: { admin: string | undefined }) {
  const theme = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (admin) localStorage.setItem("adminId", admin);
  }, [admin]);

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.25,
        }}
      />

      {/* Content */}
      <Container maxWidth="xl">
        <Box
          sx={{
            position: "relative",
            width: "100%",
            px: { xs: 3, md: 6 },
            py: { xs: 10, md: 15 },
          }}
        >
          <Grid container spacing={8} alignItems="center">
            {/* LEFT SIDE */}
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                {/* Stars + Trust */}
                <Box display="flex" alignItems="center" mb={3}>
                  {[...Array(5)].map((_, i) => (
                    <SvgIcon
                      key={i}
                      sx={{ color: "#FFD700", fontSize: 20, mr: 0.5 }}
                    >
                      <Star />
                    </SvgIcon>
                  ))}
                  <Typography variant="body2" color="white" ml={1}>
                    Trusted by 1000+ happy customers
                  </Typography>
                </Box>

                {/* Headline */}
                <Typography
                  variant="h2"
                  fontWeight="bold"
                  color="white"
                  sx={{ lineHeight: 1.2 }}
                >
                  Professional <br />
                  <span style={{ color: theme.palette.secondary.main }}>
                    Cleaning
                  </span>{" "}
                  Services
                </Typography>

                {/* Subtext */}
                <Typography
                  variant="h6"
                  color="rgba(255,255,255,0.85)"
                  mt={3}
                  mb={4}
                >
                  Transform your space with our thorough, reliable cleaning
                  services. We guarantee spotless results every time.
                </Typography>

                {/* Buttons */}
                <Box
                  display="flex"
                  flexDirection={{ xs: "column", sm: "row" }}
                  gap={2}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() =>
                      router.push(
                        admin ? `/demo/booking?admin=${admin}` : `/demo/booking`
                      )
                    }
                    sx={{
                      px: 5,
                      py: 1.5,
                      fontSize: "1rem",
                      borderRadius: "30px",
                    }}
                  >
                    Book A Cleaning
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 5,
                      py: 1.5,
                      fontSize: "1rem",
                      borderRadius: "30px",
                      borderColor: "white",
                      color: "white",
                      background: "rgba(255,255,255,0.1)",
                      "&:hover": {
                        background: "white",
                        color: theme.palette.primary.main,
                      },
                    }}
                    onClick={() =>
                      router.push(
                        admin ? `/demo/contact?admin=${admin}` : `/demo/contact`
                      )
                    }
                  >
                    Contact Us
                  </Button>
                </Box>

                {/* Trust Badges */}
                <Box
                  display="flex"
                  flexWrap="wrap"
                  gap={4}
                  mt={5}
                  color="white"
                >
                  <Box display="flex" alignItems="center" gap={1}>
                    <SvgIcon sx={{ color: theme.palette.success.main }}>
                      <ShieldIcon />
                    </SvgIcon>

                    <Typography>Fully Insured</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <SvgIcon sx={{ color: theme.palette.success.main }}>
                      <Timer />
                    </SvgIcon>
                    <Typography>Same-Day Service</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <SvgIcon sx={{ color: theme.palette.success.main }}>
                      <SparklesIcon />
                    </SvgIcon>
                    <Typography>100% Satisfaction</Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>

            {/* RIGHT SIDE */}
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Box sx={{ position: "relative", maxWidth: 500, mx: "auto" }}>
                  <Image
                    src={heroImage}
                    alt="Professional cleaning service - sparkling clean living room"
                    width={1200} // required
                    height={800} // required
                    style={{
                      borderRadius: "16px",
                      boxShadow: theme.shadows[6],
                      width: "100%",
                      height: "auto", // keeps aspect ratio
                    }}
                    priority // optional: ensures hero loads fast
                  />

                  {/* Floating Stat Card */}
                  <Paper
                    elevation={4}
                    sx={{
                      position: "absolute",
                      bottom: -20,
                      right: -20,
                      p: 3,
                      borderRadius: 3,
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="h5" fontWeight="bold" color="primary">
                      100%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Satisfaction
                    </Typography>
                  </Paper>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
