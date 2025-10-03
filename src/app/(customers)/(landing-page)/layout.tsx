import { ReactNode } from "react";
import { Box, Container, Typography } from "@mui/material";
import CustomThemeProvider from "@/app/components/custom-theme-provider";
import TopBarBox from "./components/top-bar-box";
import FooterBox from "./components/footer-box";
import TopLoader from "@/app/components/top-loader";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Cleaning service website Demo | Innovative Solutions for growing cleaning service professionals",
  description:
    "Explore our live demo website showcasing cutting-edge tools for cleaning service professionals. Our platform offers creative solutions for booking, loyalty systems, and blogging to elevate your cleaning service business.",
  keywords:
    "cleaning service demo, cleaning service solutions, booking, modern cleaning service website, cleaning service website",
  icons: {
    icon: "/images/logo.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title:
      "Cleaning service website Demo | Innovative Solutions for growing cleaning service professionals",
    description:
      "Cleaning service website Demo | Innovative Solutions for growing cleaning service professionals",
    url: "https://sparklebyimpact.live",
    type: "website",
    images: [
      {
        url: "https://sparklebyimpact.live/images/logo.png",
        width: 1200,
        height: 630,
        alt: "cleaning service website Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Cleaning service website Demo | Innovative Solutions for growing cleaning service professionals",
    description:
      "Cleaning service website Demo | Innovative Solutions for growing cleaning service professionals",
    images: ["https://sparklepro.live/images/logo.png"],
  },
};

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <CustomThemeProvider>
      <TopLoader />
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
          }}
        >
          {/* Top Bar */}
          <TopBarBox>
            <Typography variant="h6" fontWeight={700} color="primary.main">
              SparkleByImpact
            </Typography>
          </TopBarBox>

          {/* Page Content */}
          <Box component="main" sx={{ flexGrow: 1 }}>
            {children}
          </Box>

          {/* Footer */}
          <FooterBox>
            <Typography variant="body2" color="text.secondary">
              Built by <strong>Impact Illustration</strong>
            </Typography>
          </FooterBox>
        </Box>
      </Container>
    </CustomThemeProvider>
  );
}
