"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Container,
} from "@mui/material";
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Phone,
  MoreHorizontal,
  Play,
  CheckCircle,
  Truck,
} from "lucide-react";
import { StatusBadge } from "./status-badge";
import EmptyState from "@/app/components/empty-state";
import { TodayStats } from "../../admin/appointments/page";
import { getAdminAvailability, updateAptStatus } from "@/app/actions";
import notify from "@/app/utils/toast";
import { DateItem } from "@/app/(customers)/demo/dashboard/components/bookings/book-again-modal";
import { DateTime } from "luxon";
import RescheduleApt from "@/app/components/reschedule-modal";
import ConfirmationModal from "../calendar/confirmation-modal";

type AppointmentStatus =
  | "upcoming"
  | "on_the_way"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface AppointmentListType {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  address: {
    street: string;
    country: string;
    state: string;
    city: string;
    zipCode: string;
  };
  serviceType: "residential" | "commercial";
  packageName: string;
  addOns: string[];
  date: string; // e.g. "YYYY-MM-DD"
  time: string; // e.g. "HH:mm"
  status: AppointmentStatus;
  estimatedDuration: string; // e.g. "6 hrs"
  durationInMinutes: number;
  price: number;
  note?: string;
  cleaner: string | null; // in case you later assign a cleaner's name or ID
}

export function ListView({
  todayStats,
  appointments,
}: {
  todayStats: TodayStats;
  appointments: AppointmentListType[];
}) {
  const [message, setMessage] = useState("");
  const [updating, setUpdating] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
    event: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedId(id);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedId(null);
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
      {/* Main Content */}
      <Box>
        {/* Stats Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Card>
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <Box sx={{ p: 1.5, bgcolor: "info.light", borderRadius: 2 }}>
                  <CalendarIcon size={24} color="#0288d1" />
                </Box>
                <Box ml={2}>
                  <Typography variant="body2" color="text.secondary">
                    Today&apos;s Appointments
                  </Typography>
                  <Typography variant="h5">{todayStats.totalToday}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Card>
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <Box sx={{ p: 1.5, bgcolor: "warning.light", borderRadius: 2 }}>
                  <Play size={24} color="#f57c00" />
                </Box>
                <Box ml={2}>
                  <Typography variant="body2" color="text.secondary">
                    In Progress
                  </Typography>
                  <Typography variant="h5">{todayStats.inProgress}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Card>
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <Box sx={{ p: 1.5, bgcolor: "success.light", borderRadius: 2 }}>
                  <CheckCircle size={24} color="#2e7d32" />
                </Box>
                <Box ml={2}>
                  <Typography variant="body2" color="text.secondary">
                    Completed Today
                  </Typography>
                  <Typography variant="h5">{todayStats.completed}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Card>
              <CardContent sx={{ display: "flex", alignItems: "center" }}>
                <Box sx={{ p: 1.5, bgcolor: "primary.light", borderRadius: 2 }}>
                  <CalendarIcon size={24} color="#1976d2" />
                </Box>
                <Box ml={2}>
                  <Typography variant="body2" color="text.secondary">
                    Revenue Today
                  </Typography>
                  <Typography variant="h5">${todayStats.revenue}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Appointments List */}
        <Card>
          <CardHeader
            title={<Typography variant="h6">Appointments</Typography>}
          />
          <CardContent sx={{ p: 0 }}>
            {message && (
              <Typography
                variant="subtitle2"
                color="error"
                textAlign={"center"}
              >
                {message}
              </Typography>
            )}
            {appointments.length > 0 ? (
              appointments.map((appointment) => (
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
                          {appointment.note
                            ? appointment.note
                            : "No Note from customer"}
                        </Typography>
                      </Grid>
                    </Grid>

                    {/* Address */}
                    <Box display="flex" alignItems="flex-start">
                      <MapPin
                        size={16}
                        style={{ marginRight: 6 }}
                        color="gray"
                      />
                      <Typography variant="body2" color="text.secondary">
                        {appointment.address.street}, {appointment.address.city}
                        , {appointment.address.state},{" "}
                        {appointment.address.zipCode},{" "}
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
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, appointment.id)}
                    >
                      <MoreHorizontal size={18} />
                    </IconButton>
                  </Box>
                </Box>
              ))
            ) : (
              <EmptyState title="No appointment found" />
            )}
          </CardContent>
        </Card>
      </Box>

      {/* Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() =>
            handleReschedule(appointments.find((a) => a.id === selectedId)!)
          }
        >
          Reschedule
        </MenuItem>
        {appointments.find((a) => a.id === selectedId)?.status !==
          "completed" &&
          appointments.find((a) => a.id === selectedId)?.status !==
            "cancelled" && (
            <MenuItem
              onClick={() =>
                handleCancel(appointments.find((a) => a.id === selectedId)!)
              }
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
