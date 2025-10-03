import { Box } from "@mui/material";
import CustomThemeProvider from "@/app/components/custom-theme-provider";
import Navigation from "./components/navigations";
import Footer from "./components/footer";
import { AuthGuard } from "@/app/guards/customer-auth-guard";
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

type Props = { children: React.ReactNode };

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <CustomThemeProvider>
        <TopLoader />
        <Navigation />

        {/* Main content area */}
        <Box>{children}</Box>

        {/* Footer */}
        <Footer />
      </CustomThemeProvider>
    </AuthGuard>
  );
}
