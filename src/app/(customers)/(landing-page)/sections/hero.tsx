"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "nextjs-toploader/app";

export default function HeroSection() {
  const router = useRouter();
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          alignItems="center"
        >
          {/* Left Content */}
          <Stack spacing={3} flex={1}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.5rem", md: "3.5rem" },
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              Get a website that works as hard as you do
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1.1rem", md: "1.25rem" },
                color: "text.secondary",
                maxWidth: 600,
              }}
            >
              Imagine a site that not only looks clean and professional but also
              streamlines your operations, wins customer trust, and helps you
              grow, With features like online booking, loyalty rewards, blogs,
              and more.
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 600,
                }}
                onClick={() => router.push("/sign-up")}
              >
                Explore Demo
              </Button>
            </Stack>
          </Stack>

          <Box
            flex={1}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: { xs: "100%", md: "100%" }, // full width
                maxWidth: 700, // control the max size so it doesn’t explode
                aspectRatio: "4 / 3", // keep nice proportions
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: 6,
              }}
            >
              <Image
                src="/images/sample.png"
                alt="Illustration / Screenshot"
                fill
                style={{ objectFit: "cover" }} // or "contain" if you prefer no cropping
                priority
              />
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
