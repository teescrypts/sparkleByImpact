import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Chip,
  Divider,
} from "@mui/material";
import { SparklesIcon } from "lucide-react";
import { BookingData } from "./booking-wizard";
import { fetchPackages } from "@/app/actions";
import {
  CommercialPackageType,
  CommercialPricingTierType,
  ResidentialPackageType,
  ResidentialPricingTierType,
} from "@/app/types";
import LoadingComponent from "@/app/components/_loading";
import EmptyState from "@/app/components/empty-state";

interface PackageStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  updatePricingTiers: (
    pricingTiers: ResidentialPricingTierType[] | CommercialPricingTierType[]
  ) => void;
  serviceType?: "residential" | "commercial" | null;
  adminId: string | undefined;
}

export const PackageStep: React.FC<PackageStepProps> = ({
  bookingData,
  updateBookingData,
  updatePricingTiers,
  serviceType,
  adminId,
}) => {
  const [packages, setPackages] = useState<
    ResidentialPackageType[] | CommercialPackageType[] | undefined
  >();

  const selectPackage = (
    pkg: ResidentialPackageType | CommercialPackageType
  ) => {
    updateBookingData({
      package: { id: pkg._id, name: pkg.name },
      // packagePrice: price,
    });

    const pricingTiers = pkg.pricingTiers;
    updatePricingTiers(pricingTiers);
  };

  useEffect(() => {
    if (serviceType) {
      fetchPackages(adminId, serviceType).then((result) => {
        if (result) {
          if (result.pkgs) {
            setPackages(result.pkgs);
          }

          if (result.error) {
            setPackages([]);
          }
        }
      });
    }
  }, [adminId, serviceType]);

  if (!bookingData.serviceType) {
    return (
      <Box textAlign="center" py={6}>
        <Typography color="text.secondary">
          Please select a service type first.
        </Typography>
      </Box>
    );
  }

  if (!packages) {
    return <LoadingComponent message="Fetching Packages..." />;
  }

  return (
    <Box>
      <Typography variant="body1" color="text.secondary" align="center" mb={4}>
        Choose the cleaning package that best fits your needs
      </Typography>

      <Grid container spacing={4}>
        {packages.length > 0 ? (
          packages.map((pkg) => {
            const isSelected = bookingData.package?.id === pkg._id;

            return (
              <Grid size={{ xs: 12, md: 4 }} key={pkg._id}>
                <Card
                  onClick={() => selectPackage(pkg)}
                  sx={{
                    cursor: "pointer",
                    border: "2px solid",
                    borderColor: isSelected ? "primary.main" : "divider",
                    boxShadow: isSelected ? 6 : 1,
                    bgcolor: isSelected ? "action.hover" : "background.paper",
                    position: "relative",
                    transition: "0.3s",
                    "&:hover": {
                      borderColor: "primary.light",
                      boxShadow: 4,
                    },
                  }}
                >
                  {(pkg.name === "Deep Cleaning" ||
                    pkg.name === "Pro Office Clean") && (
                    <Chip
                      label="Most Popular"
                      color="primary"
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 12,
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontWeight: 600,
                      }}
                    />
                  )}

                  <CardContent>
                    <Box textAlign="center" mb={2}>
                      <Box
                        sx={{
                          mx: "auto",
                          width: 56,
                          height: 56,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "primary.main",
                          mb: 2,
                        }}
                      >
                        <SparklesIcon size={28} color="#fff" />
                      </Box>
                      <Typography variant="h6" fontWeight={600}>
                        {pkg.name}
                      </Typography>
                      <Box mt={1}>
                        <Typography variant="body2">Starting Price</Typography>
                        <Typography
                          variant="h5"
                          fontWeight={700}
                          color="primary"
                        >
                          $
                          {Math.min(
                            ...pkg.pricingTiers.map((t) => t.basePrice)
                          )}
                        </Typography>
                      </Box>

                      <Typography variant="body2" color="text.secondary" mt={1}>
                        {pkg.description}
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      {pkg.services.map((service) => (
                        <Box
                          key={service._id}
                          display="flex"
                          alignItems="flex-start"
                          mb={1}
                        >
                          <Typography
                            variant="body2"
                            sx={{ color: "success.main", mr: 1 }}
                          >
                            ✓
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {service.name}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <Button
                      variant={isSelected ? "contained" : "outlined"}
                      color={isSelected ? "success" : "primary"}
                      fullWidth
                      sx={{ mt: 3 }}
                    >
                      {isSelected ? "Selected" : "Select Package"}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        ) : (
          <EmptyState title={"No package found. Please retry later"} />
        )}
      </Grid>
    </Box>
  );
};
