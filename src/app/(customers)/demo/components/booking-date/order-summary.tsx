"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Chip,
  Box,
  TextField,
} from "@mui/material";
import {
  Package,
  Home,
  Bath,
  Ruler,
  Calendar,
  Clock,
  Plus,
  CreditCard,
  Briefcase,
  Users,
  Coffee,
} from "lucide-react";
import { format } from "date-fns";
import { BookingData } from "../booking-wizard";
import { CommercialBookingData } from "../commercial-property-details";
import { ResidentialBookingData } from "../residential-property-detail";
import { DateTime } from "luxon";
import addDurationToTime from "@/app/utils/add-duration-to-time";

function isResidential(data: BookingData): data is ResidentialBookingData {
  return data.serviceType === "residential";
}

function isCommercial(data: BookingData): data is CommercialBookingData {
  return data.serviceType === "commercial";
}

interface OrderSummaryStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  message?: string;
}

export const OrderSummaryStep: React.FC<OrderSummaryStepProps> = ({
  bookingData,
  message,
  updateBookingData,
}) => {
  const [note, setNote] = useState("");
  const startDateTime = DateTime.fromISO(
    `${bookingData.date}T${bookingData.timeSlot}`,
    {
      zone: bookingData.timeZone!,
    }
  );

  const endTime = addDurationToTime(bookingData.timeSlot!, {
    hours: 0,
    minutes: bookingData.duration,
  });

  const endDateTime = DateTime.fromISO(`${bookingData.date}T${endTime}`, {
    zone: bookingData.timeZone!,
  });

  const subtotal = bookingData.packagePrice + bookingData.addOnTotal;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + tax;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box textAlign="center">
        <Typography variant="h5" fontWeight="bold">
          Review Your Booking
        </Typography>
        <Typography color="text.secondary">
          Please review all details before confirming your cleaning service
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Service Details */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                <Package size={18} style={{ marginRight: 6 }} />
                Service Details
              </Typography>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Service Type</Typography>
                <Chip
                  label={
                    bookingData.serviceType === "residential"
                      ? "Residential"
                      : "Commercial"
                  }
                  size="small"
                  color="secondary"
                />
              </Box>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Package</Typography>
                <Typography>
                  {bookingData.package?.name || "Unknown"}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              {isResidential(bookingData) &&
                bookingData.serviceType === "residential" &&
                bookingData.propertyDetails && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      mb={1}
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Home size={16} style={{ marginRight: 4 }} />
                        Bedrooms
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.bedrooms}
                      </Typography>
                    </Box>

                    <Box
                      display="flex"
                      justifyContent="space-between"
                      mb={1}
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Bath size={16} style={{ marginRight: 4 }} />
                        Bathrooms
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.bathrooms}
                      </Typography>
                    </Box>

                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Box display="flex" alignItems="center">
                        <Ruler size={16} style={{ marginRight: 4 }} />
                        Size
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.pricingTier?.size || "N/A"}
                      </Typography>
                    </Box>

                    {/* Location Details */}
                    {bookingData.propertyDetails.location && (
                      <Box mt={2}>
                        <Divider sx={{ my: 1 }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Property Location
                        </Typography>
                        <Typography>
                          {bookingData.propertyDetails.location.street},{" "}
                          {bookingData.propertyDetails.location.city},{" "}
                          {bookingData.propertyDetails.location.state},{" "}
                          {bookingData.propertyDetails.location.zipCode},{" "}
                          {bookingData.propertyDetails.location.country}
                        </Typography>
                      </Box>
                    )}
                  </>
                )}

              {isCommercial(bookingData) &&
                bookingData.serviceType === "commercial" &&
                bookingData.propertyDetails && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      mb={1}
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Briefcase size={16} style={{ marginRight: 4 }} />
                        Offices
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.offices}
                      </Typography>
                    </Box>

                    <Box
                      display="flex"
                      justifyContent="space-between"
                      mb={1}
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Users size={16} style={{ marginRight: 4 }} />
                        Cubicles
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.cubicles}
                      </Typography>
                    </Box>

                    <Box
                      display="flex"
                      justifyContent="space-between"
                      mb={1}
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Bath size={16} style={{ marginRight: 4 }} />
                        Bathrooms
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.bathrooms}
                      </Typography>
                    </Box>

                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box display="flex" alignItems="center">
                        <Coffee size={16} style={{ marginRight: 4 }} />
                        Break Rooms
                      </Box>
                      <Typography>
                        {bookingData.propertyDetails.breakRooms}
                      </Typography>
                    </Box>

                    {/* Location Details */}
                    {bookingData.propertyDetails.location && (
                      <Box mt={2}>
                        <Divider sx={{ my: 1 }} />
                        <Typography variant="subtitle2" color="text.secondary">
                          Property Location
                        </Typography>
                        <Typography>
                          {bookingData.propertyDetails.location.street},{" "}
                          {bookingData.propertyDetails.location.city},{" "}
                          {bookingData.propertyDetails.location.state},{" "}
                          {bookingData.propertyDetails.location.zipCode},{" "}
                          {bookingData.propertyDetails.location.country}
                        </Typography>
                      </Box>
                    )}
                  </>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Appointment Details */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                <Calendar size={18} style={{ marginRight: 6 }} />
                Appointment Details
              </Typography>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Box display="flex" alignItems="center" color="text.secondary">
                  <Calendar size={16} style={{ marginRight: 4 }} />
                  Date
                </Box>
                <Typography>
                  {bookingData.date
                    ? format(new Date(bookingData.date), "MMM do, yyyy")
                    : "Not selected"}
                </Typography>
              </Box>

              <Box display="flex" justifyContent="space-between">
                <Box display="flex" alignItems="center" color="text.secondary">
                  <Clock size={16} style={{ marginRight: 4 }} />
                  Estimated Time
                </Box>
                <Typography>
                  {startDateTime.toFormat("hh:mm a")} –{" "}
                  {endDateTime.toFormat("hh:mm a")}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add-ons */}
      {bookingData.addOns && bookingData.addOns.length > 0 && (
        <Card>
          <CardContent>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              <Plus size={18} style={{ marginRight: 6 }} />
              Add-ons ({bookingData.addOns.length})
            </Typography>

            {bookingData.addOns.map((addOn) => (
              <Box
                key={addOn.id}
                display="flex"
                justifyContent="space-between"
                mb={1}
              >
                <Typography>{addOn.name}</Typography>
                <Typography fontWeight="medium">+${addOn.price}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Pricing Summary */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            <CreditCard size={18} style={{ marginRight: 6 }} />
            Pricing Summary
          </Typography>

          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="text.secondary">Base Package</Typography>
            <Typography>${bookingData.packagePrice}</Typography>
          </Box>

          {bookingData.addOnTotal > 0 && (
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography color="text.secondary">Add-ons</Typography>
              <Typography>+${bookingData.addOnTotal}</Typography>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography>Subtotal</Typography>
            <Typography fontWeight="medium">${subtotal}</Typography>
          </Box>

          <Box display="flex" justifyContent="space-between" mb={1}>
            <Typography color="text.secondary">Tax (8%)</Typography>
            <Typography>${tax}</Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box display="flex" justifyContent="space-between">
            <Typography variant="h6" fontWeight="bold">
              Total
            </Typography>
            <Typography variant="h6" color="primary" fontWeight="bold">
              ${total}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <TextField
        variant="outlined"
        label="Notes to Cleaner (Optional)"
        fullWidth
        multiline
        minRows={3}
        value={note}
        onChange={(e) => {
          setNote(e.target.value);

          updateBookingData({
            note: e.target.value,
          });
        }}
        sx={{ mt: 3 }}
      />

      {message && (
        <Typography color="error" textAlign={"center"} variant="subtitle2">
          {message}
        </Typography>
      )}

      <Card sx={{ bgcolor: "action.hover" }}>
        <CardContent>
          <Typography variant="body2" textAlign="center" color="text.secondary">
            By booking this service, you agree to our terms and conditions. A
            confirmation email will be sent to you after booking.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};
