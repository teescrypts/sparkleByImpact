"use client";

import { AppointmentListType } from "@/app/(admin)/components/appointments/list-view";
import { StatusBadge } from "@/app/(admin)/components/appointments/status-badge";
import ConfirmationModal from "@/app/(admin)/components/calendar/confirmation-modal";
import RescheduleApt, { DateItem } from "@/app/components/reschedule-modal";
import {
  Typography,
  IconButton,
  MenuItem,
  Container,
  Box,
  Grid,
  Button,
  Menu,
} from "@mui/material";
import {
  CheckCircle,
  Clock,
  MapPin,
  MoreHorizontal,
  Phone,
  Play,
  Truck,
  User,
} from "lucide-react";
import React, { useState } from "react";
import Page from "../../admin/account/page";
import { AppointmentStatus } from "@/app/(customers)/demo/dashboard/components/bookings/appointment-card";
import { updateAptStatus, getAdminAvailability } from "@/app/actions";
import notify from "@/app/utils/toast";
import { DateTime } from "luxon";

export function AppointmentDetails({
  appointment,
}: {
  appointment: AppointmentListType;
}) {
  const [message, setMessage] = useState("");
  const [updating, setUpdating] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [fullZoneName, setFullZoneName] = useState<string | null>(null);
  const [offset, setOffset] = useState("");
  const [duration, setDuration] = useState<number>();
  const [openRes, setOpenRes] = useState(false);
  const handleOpenRes = () => setOpenRes(true);
  const handleCloseRes = () => {
    setOpenRes(false);
    setDates([]);
    setNextStartDate(undefined);
    setFullZoneName(null);
    setOffset("");
  };
  const [selectedApt, setSelectedApt] = useState<AppointmentListType>();
  const [dates, setDates] = useState<DateItem[]>([]);
  const [nextStartDate, setNextStartDate] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadngMore] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const handleOpen = () => setOpenConfirm(true);
  const handleClose = () => setOpenConfirm(false);

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>
    // id: string
  ) => {
    setAnchorEl(event.currentTarget);
    // setSelectedId(id);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    // setSelectedId(null);
  };

  const updateStatus = (id: string, newStatus: AppointmentStatus) => {
    setUpdating(true);
    updateAptStatus(newStatus, id).then((res) => {
      if (res) {
        if (res.error) {
          setMessage(res.error);
          setUpdating(false);
        }

        if (res.message) {
          notify(res.message);
          setUpdating(false);
          handleCloseRes();
          handleClose();
          setDates([]);
          setNextStartDate(undefined);
          setFullZoneName(null);
          setOffset("");
        }
      }
    });
  };

  const handleReschedule = (selectedAppountment: AppointmentListType) => {
    handleMenuClose();
    setLoading(true);
    setSelectedApt(selectedAppountment);
    handleOpenRes();
    setDuration(selectedAppountment.durationInMinutes);
    getAvailability(selectedAppountment.durationInMinutes, nextStartDate);
  };

  const getAvailability = (duration: number, startDate?: string) => {
    getAdminAvailability(duration, startDate).then((result) => {
      if (result) {
        if (result?.error) {
          handleAvailabilityErr(result.error);
        }

        if (result?.availability) {
          handleAvailabilitySuccess(
            result.availability,
            result.timeZone,
            result.nextStartDate
          );
        }
      }
    });
  };

  const handleLoadMore = () => {
    if (selectedApt) {
      setLoadngMore(true);
      setDuration(selectedApt.durationInMinutes);
      getAvailability(selectedApt.durationInMinutes, nextStartDate);
    }
  };

  const handleAvailabilityErr = (errMsg: string) => {
    setMessage(errMsg);
    if (loading) setLoading(false);
    if (loadingMore) setLoadngMore(false);
    handleCloseRes();
  };

  const handleAvailabilitySuccess = (
    availability: DateItem[],
    timeZone: string,
    nextDate: string
  ) => {
    setDates((prev) => {
      if (prev) {
        return [...prev, ...availability];
      } else {
        return prev;
      }
    });
    setNextStartDate(nextDate);
    const now = DateTime.now().setZone(timeZone);
    setFullZoneName(now.offsetNameLong);
    setOffset(now.toFormat("ZZZZ"));
    setLoading(false);
    setLoadngMore(false);
  };

  const handleCancel = (selectedAppountment: AppointmentListType) => {
    handleMenuClose();
    setSelectedApt(selectedAppountment);
    handleOpen();
  };

  const getStatusActions = (appointment: AppointmentListType) => {
    switch (appointment.status) {
      case "upcoming":
        return (
          <Button
            size="small"
            variant="outlined"
            onClick={() => updateStatus(appointment.id, "on_the_way")}
            startIcon={<Truck size={18} />}
            disabled={updating}
          >
            On the way
          </Button>
        );
      case "on_the_way":
        return (
          <Button
            size="small"
            variant="outlined"
            onClick={() => updateStatus(appointment.id, "in_progress")}
            startIcon={<Play size={18} />}
            disabled={updating}
          >
            Start cleaning
          </Button>
        );
      case "in_progress":
        return (
          <Button
            size="small"
            variant="outlined"
            onClick={() => updateStatus(appointment.id, "completed")}
            startIcon={<CheckCircle size={18} />}
            disabled={updating}
          >
            Complete
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="xl">
      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}
      {/* Main Content */}
      <Box
        key={appointment.id}
        sx={{
          p: 3,
          borderBottom: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: { xs: "column", md: "row" }, // responsive layout
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Left - Details */}
        <Box flex={1} mr={{ md: 3 }}>
          {/* Customer Info */}
          <Box display="flex" alignItems="center" mb={2}>
            <Box sx={{ p: 1, bgcolor: "grey.100", borderRadius: 2 }}>
              <User size={20} />
            </Box>
            <Box ml={2}>
              <Typography fontWeight="bold">
                {appointment.customer.name}
              </Typography>
              <Box display="flex" gap={2} color="text.secondary">
                <Box display="flex" alignItems="center">
                  <Phone size={16} style={{ marginRight: 4 }} />
                  <Typography variant="body2">
                    {appointment.customer.phone}
                  </Typography>
                </Box>
                <Typography variant="body2">
                  {appointment.customer.email}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Service Info */}
          <Grid container spacing={2} mb={2}>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight="medium"
              >
                Service
              </Typography>
              <Typography fontWeight="medium">
                {appointment.serviceType}
              </Typography>
            </Grid>
            {/* Package */}
            {appointment.packageName && (
              <Grid size={{ xs: 12, md: 3 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight="medium"
                >
                  Package
                </Typography>
                <Typography fontWeight="medium">
                  {appointment.packageName}
                </Typography>
              </Grid>
            )}
            {/* Add-ons */}
            {appointment.addOns?.length > 0 && (
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight="medium"
                >
                  Add-ons
                </Typography>
                <Typography fontWeight="medium">
                  {appointment.addOns.join(", ")}
                </Typography>
              </Grid>
            )}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                display="flex"
                alignItems="center"
              >
                <Clock size={16} style={{ marginRight: 4 }} />
                Date & Time
              </Typography>
              <Typography fontWeight="medium">
                {new Date(appointment.date).toLocaleDateString()} at{" "}
                {appointment.time}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight="medium"
              >
                Duration & Price
              </Typography>
              <Typography fontWeight="medium">
                {appointment.estimatedDuration} • ${appointment.price}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight="medium"
              >
                Customer&apos;s Note
              </Typography>
              <Typography fontWeight="medium">
                {appointment.note ? appointment.note : "No Note from customer"}
              </Typography>
            </Grid>
          </Grid>

          {/* Address */}
          <Box display="flex" alignItems="flex-start">
            <MapPin size={16} style={{ marginRight: 6 }} color="gray" />
            <Typography variant="body2" color="text.secondary">
              {appointment.address.street}, {appointment.address.city},{" "}
              {appointment.address.state}, {appointment.address.zipCode},{" "}
              {appointment.address.country}
            </Typography>
          </Box>
        </Box>

        {/* Right - Status & Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            alignSelf: { xs: "flex-start", md: "flex-start" },
            mt: { xs: 2, md: 0 }, // spacing when stacked
          }}
        >
          <StatusBadge status={appointment.status} />
          {getStatusActions(appointment)}
          <IconButton size="small" onClick={(e) => handleMenuOpen(e)}>
            <MoreHorizontal size={18} />
          </IconButton>
        </Box>
      </Box>

      {/* Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleReschedule(appointment)!}>
          Reschedule
        </MenuItem>
        {appointment?.status !== "completed" &&
          appointment?.status !== "cancelled" && (
            <MenuItem
              onClick={() => handleCancel(appointment)!}
              sx={{ color: "error.main" }}
            >
              Cancel
            </MenuItem>
          )}
      </Menu>

      {selectedApt && duration && (
        <RescheduleApt
          open={openRes}
          onClose={handleCloseRes}
          dates={dates}
          fullZoneName={fullZoneName}
          loadMore={handleLoadMore}
          isLoading={loadingMore}
          offset={offset}
          apt={selectedApt.id}
          duration={duration}
          isAdmin={true}
        />
      )}

      {selectedApt && (
        <ConfirmationModal
          open={openConfirm}
          message="Are you sure you want to cancel this appointment?"
          confirmText="Yes, Cancel"
          onClose={handleClose}
          loading={updating}
          cancelText="No, don't cancel"
          onConfirm={() => updateStatus(selectedApt.id, "cancelled")}
        />
      )}
    </Container>
  );
}

export default Page;
