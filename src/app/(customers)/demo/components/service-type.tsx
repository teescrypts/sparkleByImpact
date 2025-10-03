import React from "react";
import {
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Button,
  Grid,
  Box,
  SvgIcon,
} from "@mui/material";
import { BookingData } from "./booking-wizard";
import HomeSmile from "@/app/icons/untitled-ui/duocolor/home-smile";
import StoreFront from "@/app/icons/untitled-ui/duocolor/store-front";

interface ServiceTypeStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
}

export const ServiceTypeStep: React.FC<ServiceTypeStepProps> = ({
  bookingData,
  updateBookingData,
}) => {
  const selectServiceType = (type: "residential" | "commercial") => {
    updateBookingData({ serviceType: type });
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography
        variant="body1"
        color="text.secondary"
        align="center"
        sx={{ mb: 4 }}
      >
        Choose the type of property you need cleaned
      </Typography>

      <Grid container spacing={4}>
        {/* Residential */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            sx={{
              border: 2,
              borderColor:
                bookingData.serviceType === "residential"
                  ? "primary.main"
                  : "divider",
              boxShadow:
                bookingData.serviceType === "residential"
                  ? 4
                  : "0px 2px 4px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              "&:hover": {
                borderColor: "primary.light",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea
              component="div"
              onClick={() => selectServiceType("residential")}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    mx: "auto",
                    mb: 2,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SvgIcon sx={{ fontSize: 32, color: "primary.contrastText" }}>
                    <HomeSmile />
                  </SvgIcon>
                </Box>

                <Typography variant="h6" gutterBottom>
                  Residential
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  Houses, apartments, condos, and other residential properties
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  ✓ Living rooms & bedrooms <br />
                  ✓ Kitchens & bathrooms <br />✓ Personal attention to detail
                </Typography>

                <Button
                  fullWidth
                  variant={
                    bookingData.serviceType === "residential"
                      ? "contained"
                      : "outlined"
                  }
                  color={
                    bookingData.serviceType === "residential"
                      ? "success"
                      : "primary"
                  }
                >
                  {bookingData.serviceType === "residential"
                    ? "Selected"
                    : "Select Residential"}
                </Button>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        {/* Commercial */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card
            sx={{
              border: 2,
              borderColor:
                bookingData.serviceType === "commercial"
                  ? "primary.main"
                  : "divider",
              boxShadow:
                bookingData.serviceType === "commercial"
                  ? 4
                  : "0px 2px 4px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              "&:hover": {
                borderColor: "primary.light",
                boxShadow: 6,
              },
            }}
          >
            <CardActionArea
              component="div"
              onClick={() => selectServiceType("commercial")}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    mx: "auto",
                    mb: 2,
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SvgIcon sx={{ fontSize: 32, color: "primary.contrastText" }}>
                    <StoreFront />
                  </SvgIcon>
                </Box>

                <Typography variant="h6" gutterBottom>
                  Commercial
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  Offices, retail spaces, restaurants, and business facilities
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  ✓ Office spaces & conference rooms <br />
                  ✓ Reception areas & lobbies <br />✓ Professional standard
                  cleaning
                </Typography>

                <Button
                  fullWidth
                  variant={
                    bookingData.serviceType === "commercial"
                      ? "contained"
                      : "outlined"
                  }
                  color={
                    bookingData.serviceType === "commercial"
                      ? "success"
                      : "primary"
                  }
                >
                  {bookingData.serviceType === "commercial"
                    ? "Selected"
                    : "Select Commercial"}
                </Button>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
