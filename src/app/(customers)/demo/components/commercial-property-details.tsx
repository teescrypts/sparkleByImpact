import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Chip,
  SvgIcon,
} from "@mui/material";
import Add from "@/app/icons/untitled-ui/duocolor/add";
import Remove from "@/app/icons/untitled-ui/duocolor/remove";
import {
  Bath,
  Ruler,
  MapPin,
  StoreIcon,
  CuboidIcon,
  Coffee,
} from "lucide-react";
import { Country, City, State } from "country-state-city";
import { CommercialPricingTierType } from "@/app/types";
import { commercialDetails } from "./booking-wizard";

// Types
export interface CommercialBookingData {
  serviceType: "residential" | "commercial" | null;
  package: {
    id: string;
    name: string;
    pricingTiers?: CommercialPricingTierType;
  } | null;
  duration: number;
  packagePrice: number;
  propertyDetails: commercialDetails | null;
  addOns: { id: string; name: string; duration: number; price: number }[];
  addOnTotal: number;
  date: string | null;
  timeSlot: string | null;
  timeZone: string | null;
  note: string | null;
}

interface PropertyDetailsStepProps {
  bookingData: CommercialBookingData;
  pricingTiers: CommercialPricingTierType[];
  updateBookingData: (updates: Partial<CommercialBookingData>) => void;
}

// Helpers
const getSizeOptions = (tiers: CommercialPricingTierType[]) =>
  tiers.map((t) => ({ value: t._id, label: t.size }));

const SectionHeader = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <Box display="flex" alignItems="center" mb={2}>
    <Box
      sx={{
        width: 40,
        height: 40,
        bgcolor: "primary.main",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mr: 2,
      }}
    >
      <SvgIcon sx={{ color: "white" }}>{icon}</SvgIcon>
    </Box>
    <Box>
      <Typography variant="subtitle1" fontWeight={600}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {subtitle}
      </Typography>
    </Box>
  </Box>
);

export const CommercialPropertyDetailsStep: React.FC<
  PropertyDetailsStepProps
> = ({ bookingData, pricingTiers, updateBookingData }) => {
  const { propertyDetails } = bookingData;

  // Update handlers
  const updateOffice = (change: number) => {
    if (propertyDetails) {
      const offices = propertyDetails.offices;

      updateBookingData({
        propertyDetails: {
          ...propertyDetails,
          offices: Math.max(1, Math.min(10, offices + change)),
        },
      });
    }
  };

  const updateBathrooms = (change: number) => {
    if (propertyDetails) {
      const bathrooms = propertyDetails.bathrooms;

      updateBookingData({
        propertyDetails: {
          ...propertyDetails,
          bathrooms: Math.max(1, Math.min(10, bathrooms + change)),
        },
      });
    }
  };

  const updateCubicle = (change: number) => {
    if (propertyDetails) {
      const cubicles = propertyDetails.cubicles;

      updateBookingData({
        propertyDetails: {
          ...propertyDetails,
          cubicles: Math.max(0, Math.min(10, cubicles + change)),
        },
      });
    }
  };

  const updateBreakRoom = (change: number) => {
    if (propertyDetails) {
      const breakRooms = propertyDetails.breakRooms;

      updateBookingData({
        propertyDetails: {
          ...propertyDetails,
          breakRooms: Math.max(0, Math.min(10, breakRooms + change)),
        },
      });
    }
  };

  const updateSize = (id: string) => {
    const tier = pricingTiers.find((t) => t._id === id);
    if (tier) {
      const defaultDetails = {
        pricingTier: { size: tier.size, id: tier._id },
        location: null,
        offices: 1,
        bathrooms: 1,
        cubicles: 0,
        breakRooms: 0,
      };

      updateBookingData({
        package: { ...bookingData.package!, pricingTiers: tier },
        propertyDetails: defaultDetails,
      });
    }
  };

  const updateLocation = (
    name: "street" | "country" | "state" | "city" | "zipCode",
    value: string
  ) => {
    if (propertyDetails) {
      const location = propertyDetails.location || {
        street: "",
        country: "",
        state: "",
        city: "",
        zipCode: "",
      };

      updateBookingData({
        propertyDetails: {
          ...propertyDetails,
          location: { ...location, [name]: value },
        },
      });
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <Typography variant="body1" color="text.secondary" align="center">
        Tell us about your property to get accurate pricing
      </Typography>

      {/* Property Size */}
      <Card>
        <CardContent>
          <SectionHeader
            icon={<Ruler />}
            title="Property Size"
            subtitle="Approximate square footage"
          />
          <FormControl fullWidth>
            <InputLabel>Select property size</InputLabel>
            <Select
              value={propertyDetails?.pricingTier?.id || ""}
              onChange={(e) => updateSize(e.target.value)}
              label="Select property size"
            >
              {getSizeOptions(pricingTiers).map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardContent>
          <SectionHeader
            icon={<MapPin />}
            title="Property Location"
            subtitle="Where is your property located?"
          />

          <TextField
            label="Street Address"
            fullWidth
            value={propertyDetails?.location?.street || ""}
            onChange={(e) => updateLocation("street", e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Country */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Country</InputLabel>
            <Select
              value={propertyDetails?.location?.country || ""}
              onChange={(e) => updateLocation("country", e.target.value)}
              label="Country"
            >
              {Country.getAllCountries().map((c) => (
                <MenuItem key={c.isoCode} value={c.isoCode}>
                  {c.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* State */}
          {propertyDetails?.location?.country && (
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>State</InputLabel>
              <Select
                value={propertyDetails.location.state || ""}
                onChange={(e) => updateLocation("state", e.target.value)}
                label="State"
              >
                {State.getStatesOfCountry(propertyDetails.location.country).map(
                  (s) => (
                    <MenuItem key={s.isoCode} value={s.isoCode}>
                      {s.name}
                    </MenuItem>
                  )
                )}
              </Select>
            </FormControl>
          )}

          {/* City */}
          {propertyDetails?.location?.state && (
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>City</InputLabel>
              <Select
                value={propertyDetails.location.city || ""}
                onChange={(e) => updateLocation("city", e.target.value)}
                label="City"
              >
                {City.getCitiesOfState(
                  propertyDetails.location.country,
                  propertyDetails.location.state
                ).map((city) => (
                  <MenuItem key={city.name} value={city.name}>
                    {city.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          <TextField
            label="Zip Code"
            fullWidth
            value={propertyDetails?.location?.zipCode || ""}
            onChange={(e) => updateLocation("zipCode", e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Bedrooms & Bathrooms */}
      {propertyDetails && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { md: "1fr 1fr" },
            gap: 3,
          }}
        >
          {/* Bedrooms */}
          <Card>
            <CardContent>
              <SectionHeader
                icon={<StoreIcon />}
                title="Offices"
                subtitle="Number of Offices to clean"
              />
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
              >
                <IconButton
                  onClick={() => updateOffice(-1)}
                  disabled={propertyDetails.offices <= 1}
                >
                  <Remove />
                </IconButton>
                <Typography variant="h5" fontWeight="bold">
                  {propertyDetails.offices}
                </Typography>
                <IconButton
                  onClick={() => updateOffice(1)}
                  disabled={propertyDetails.offices >= 10}
                >
                  <Add />
                </IconButton>
              </Box>
            </CardContent>
          </Card>

          {/* Bathrooms */}
          <Card>
            <CardContent>
              <SectionHeader
                icon={<Bath />}
                title="Bathrooms"
                subtitle="Number of bathrooms to clean"
              />
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
              >
                <IconButton
                  onClick={() => updateBathrooms(-1)}
                  disabled={propertyDetails.bathrooms <= 1}
                >
                  <Remove />
                </IconButton>
                <Typography variant="h5" fontWeight="bold">
                  {propertyDetails.bathrooms}
                </Typography>
                <IconButton
                  onClick={() => updateBathrooms(1)}
                  disabled={propertyDetails.bathrooms >= 10}
                >
                  <Add />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}

      {propertyDetails && (
        <Card>
          <CardContent>
            <SectionHeader
              icon={<CuboidIcon />}
              title="Cubilces"
              subtitle="Number of Cubicles to clean"
            />
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={2}
            >
              <IconButton
                onClick={() => updateCubicle(-1)}
                disabled={propertyDetails.cubicles <= 0}
              >
                <Remove />
              </IconButton>
              <Typography variant="h5" fontWeight="bold">
                {propertyDetails.cubicles}
              </Typography>
              <IconButton
                onClick={() => updateCubicle(1)}
                disabled={propertyDetails.cubicles >= 10}
              >
                <Add />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      )}

      {propertyDetails && (
        <Card>
          <CardContent>
            <SectionHeader
              icon={<Coffee />}
              title="Breakrooms"
              subtitle="Number of breakrooms to clean"
            />
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={2}
            >
              <IconButton
                onClick={() => updateBreakRoom(-1)}
                disabled={propertyDetails.breakRooms <= 0}
              >
                <Remove />
              </IconButton>
              <Typography variant="h5" fontWeight="bold">
                {propertyDetails.breakRooms}
              </Typography>
              <IconButton
                onClick={() => updateBreakRoom(1)}
                disabled={propertyDetails.breakRooms >= 10}
              >
                <Add />
              </IconButton>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {propertyDetails && (
        <Card sx={{ bgcolor: "grey.100" }}>
          <CardContent>
            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              mb={1}
            >
              Property Summary
            </Typography>
            <Box display="flex" justifyContent="center" gap={2} flexWrap="wrap">
              <Chip
                label={`${propertyDetails.offices} Offices`}
                color="primary"
              />
              <Chip
                label={`${propertyDetails.bathrooms} Bathrooms`}
                color="primary"
              />
              <Chip
                label={`${propertyDetails.cubicles} Cubicles`}
                color="primary"
              />
              <Chip
                label={`${propertyDetails.breakRooms} Breakrooms`}
                color="primary"
              />
              {propertyDetails.pricingTier.size && (
                <Chip
                  label={`${propertyDetails.pricingTier.size} Size`}
                  color="primary"
                />
              )}
              {propertyDetails?.location?.city && (
                <Chip label={propertyDetails.location.city} color="secondary" />
              )}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
