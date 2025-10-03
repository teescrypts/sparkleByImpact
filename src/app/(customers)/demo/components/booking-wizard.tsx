"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { ServiceTypeStep } from "./service-type";
import { PackageStep } from "./package-step";
import {
  ResidentialBookingData,
  ResidentialPropertyDetailsStep,
} from "./residential-property-detail";
import { AddOnsStep } from "./add-ons";
import { OrderSummaryStep } from "./booking-date/order-summary";
import { DateTimeStep } from "./date-time-step";
import {
  CommercialPricingTierType,
  ResidentialPricingTierType,
  ServiceAreaType,
} from "@/app/types";
import ServiceContentModal from "./service-content-modal";
import { useUserData } from "@/app/guards/customer-auth-guard";
import { LoginModal } from "./login";
import {
  CommercialBookingData,
  CommercialPropertyDetailsStep,
} from "./commercial-property-details";
import { BookApt } from "@/app/actions";
import { useRouter } from "nextjs-toploader/app";

export interface residentialDetails {
  pricingTier: { size: string; id: string } | null;
  location: {
    street: string | undefined;
    country: string | undefined;
    state: string | undefined;
    city: string | undefined;
    zipCode: string | undefined;
  } | null;
  bedrooms: number;
  bathrooms: number;
}

export interface commercialDetails {
  pricingTier: { size: string; id: string };
  location: {
    street: string;
    country: string;
    state: string;
    city: string;
    zipCode: string;
  } | null;
  offices: number;
  cubicles: number;
  bathrooms: number;
  breakRooms: number;
}

export type BookingData = ResidentialBookingData | CommercialBookingData;

const getSteps = (serviceType: "residential" | "commercial" | null) => {
  return [
    { id: "service", title: "Service Type", component: ServiceTypeStep },
    { id: "package", title: "Choose Package", component: PackageStep },
    {
      id: "details",
      title: "Property Details",
      component:
        serviceType === "residential"
          ? ResidentialPropertyDetailsStep
          : CommercialPropertyDetailsStep,
    },
    { id: "addons", title: "Add-ons", component: AddOnsStep },
    { id: "datetime", title: "Date & Time", component: DateTimeStep },
    { id: "summary", title: "Order Summary", component: OrderSummaryStep },
  ];
};

const isLocationValid = (
  details: residentialDetails | commercialDetails | null
) => {
  if (!details || !details.location) return false;
  const { street, country, state, city, zipCode } = details.location;
  return Boolean(street && country && state && city && zipCode);
};

export const BookingWizard: React.FC<{
  serviceArea: ServiceAreaType;
  adminId: string | undefined;
}> = ({ serviceArea, adminId }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceType: null,
    package: null,
    packagePrice: 0,
    duration: 0,
    propertyDetails: null,
    addOns: [],
    addOnTotal: 0,
    date: null,
    timeSlot: null,
    timeZone: null,
    note: null,
  });
  const [pricingTiers, setPricingTiers] = useState<
    ResidentialPricingTierType[] | CommercialPricingTierType[] | null
  >(null);

  const updatePricingTiers = (
    fetchedpricingTiers:
      | ResidentialPricingTierType[]
      | CommercialPricingTierType[]
  ) => {
    setPricingTiers(fetchedpricingTiers);
  };

  const router = useRouter();
  const user = useUserData();

  const handleBookApt = async () => {
    if (typeof user === "string") {
      handleOpen();
      return;
    }

    setLoading(true);

    const result = await BookApt(bookingData, adminId);

    if (result) {
      if (result.message) {
        router.push(
          adminId
            ? `/demo/dashboard/bookings?adminId=${adminId}`
            : `/demo/dashboard/bookings`
        );
      }

      if (result.error) {
        setMessage(result.error);
        setLoading(false);
      }
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateBookingData = (updates: any) => {
    setBookingData((prev) => ({ ...prev, ...updates }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return bookingData.serviceType !== null;
      case 1:
        return bookingData.package !== null;
      case 2:
        return isLocationValid(bookingData.propertyDetails);
      case 4:
        return bookingData.date !== null && bookingData.timeSlot !== null;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (
      currentStep < getSteps(bookingData.serviceType).length - 1 &&
      canProceed()
    ) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = getSteps(bookingData.serviceType)[currentStep]
    .component;

  const [open, setOpen] = useState(true);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    const container = document.getElementById("step-content");
    if (container) {
      container.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  return (
    <>
      <Box
        sx={{
          py: 6,
          mt: 10,
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Box maxWidth="lg" mx="auto" px={2}>
          {/* Progress Stepper */}
          <Stepper activeStep={currentStep} alternativeLabel sx={{ mb: 6 }}>
            {getSteps(bookingData.serviceType).map((step) => (
              <Step key={step.id}>
                <StepLabel>{step.title}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Step Content */}
          <Paper
            elevation={3}
            sx={{
              p: 4,
              display: "flex",
              flexDirection: "column",
              minHeight: "70vh", // give room for content + sticky footer
            }}
          >
            {/* Step Title */}
            <Typography variant="h5" fontWeight={600} mb={3}>
              {getSteps(bookingData.serviceType)[currentStep].title}
            </Typography>

            {/* Scrollable Step Content */}
            <Box
              sx={{ flex: 1, overflowY: "auto", pr: 1 }} // scrollable body
              id="step-content"
            >
              <CurrentStepComponent
                bookingData={bookingData as any} // eslint-disable-line @typescript-eslint/no-explicit-any
                updateBookingData={updateBookingData}
                updatePricingTiers={updatePricingTiers}
                message={message}
                serviceType={bookingData.serviceType}
                pricingTiers={pricingTiers as any} // eslint-disable-line @typescript-eslint/no-explicit-any
                adminId={adminId}
              />
            </Box>

            {/* Sticky Footer Navigation */}
            <Box
              mt={3}
              pt={3}
              display="flex"
              justifyContent="space-between"
              borderTop="1px solid"
              borderColor="divider"
              sx={{
                position: "sticky",
                bottom: 0,
                bgcolor: "background.paper",
              }}
            >
              <Button
                variant="outlined"
                onClick={prevStep}
                disabled={currentStep === 0}
                startIcon={<ChevronLeft size={18} />}
                sx={{ minWidth: 120 }}
              >
                Previous
              </Button>

              {currentStep < getSteps(bookingData.serviceType).length - 1 ? (
                <Button
                  variant="contained"
                  onClick={nextStep}
                  disabled={!canProceed()}
                  endIcon={<ChevronRight size={18} />}
                  sx={{ minWidth: 120 }}
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="success"
                  onClick={async () => await handleBookApt()}
                  startIcon={!loading && <Check size={18} />}
                  disabled={loading}
                  sx={{ minWidth: 120 }}
                >
                  {loading ? <CircularProgress size={"small"} /> : "Book Now"}
                </Button>
              )}
            </Box>
          </Paper>
        </Box>
      </Box>

      {typeof user !== "string" && (
        <ServiceContentModal
          open={open}
          onClose={handleClose}
          content={serviceArea}
          adminId={adminId}
        />
      )}

      {typeof user === "string" && (
        <LoginModal
          adminId={adminId}
          open={open}
          onClose={handleClose}
          onOpen={handleOpen}
        >
          <Typography>Log in</Typography>{" "}
        </LoginModal>
      )}
    </>
  );
};
