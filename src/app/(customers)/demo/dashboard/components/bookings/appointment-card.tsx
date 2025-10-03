"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Box,
  Button,
  Chip,
  LinearProgress,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Clock,
  MapPin,
  Calendar,
  Repeat,
  Edit,
  X,
  CheckCircle,
  Hourglass,
  Truck,
  Sparkles,
  Ban,
} from "lucide-react";
import { cancelApt, getDasboardAvailability } from "@/app/actions";
import notify from "@/app/utils/toast";
import CancelConfirmationModal from "./cancel-confirmation";
import RescheduleApt, {
  DateItem,
} from "../../../../../components/reschedule-modal";
import { DateTime } from "luxon";
import BookAgainModal from "./book-again-modal";

export type AppointmentStatus =
  | "upcoming"
  | "on_the_way"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Appointment {
  id: string;
  packageName: string;
  addOnsName: string[];
  date: string;
  time: string;
  address: string;
  serviceType: string;
  status: AppointmentStatus;
  cleaner?: string;
  estimatedDuration: number;
  price: number;
  note?: string;
}

const statusConfig: Record<
  AppointmentStatus,
  {
    label: string;
    color: "default" | "primary" | "success" | "error";
    showProgress: boolean;
    icon: React.ReactNode;
  }
> = {
  upcoming: {
    label: "Upcoming",
    color: "primary",
    showProgress: false,
    icon: <Hourglass size={16} />,
  },
  on_the_way: {
    label: "On the Way",
    color: "primary",
    showProgress: true,
    icon: <Truck size={16} />,
  },
  in_progress: {
    label: "Cleaning",
    color: "primary",
    showProgress: true,
    icon: <Sparkles size={16} />,
  },
  completed: {
    label: "Completed",
    color: "success",
    showProgress: false,
    icon: <CheckCircle size={16} />,
  },
  cancelled: {
    label: "Cancelled",
    color: "error",
    showProgress: false,
    icon: <Ban size={16} />,
  },
};

interface AppointmentCardProps {
  appointment: Appointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const config = statusConfig[appointment.status];
  const showActions = appointment.status !== "cancelled";
  const canCancel = ["upcoming", "on-the-way"].includes(appointment.status);
  const canReschedule = appointment.status === "upcoming";

  const [selectedService, setSelectedService] = useState<{
    type: string;
    id: string;
  }>();
  const [openCancel, setOpenCancel] = useState(false);
  const handleOpenCancel = () => setOpenCancel(true);
  const handleCloseCancel = () => setOpenCancel(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadngMore] = useState(false);

  const [openBookAgain, setOpenBookAgain] = useState(false);
  const handleOpenBookAgain = () => setOpenBookAgain(true);
  const handleCloseBookAgain = () => setOpenBookAgain(false);

  const handleCancel = (id: string) => {
    setLoading(true);
    cancelApt(id).then((result) => {
      if (result) {
        if (result?.error) {
          setMessage(result.error);
          setLoading(false);
          handleCloseCancel();
        }

        if (result?.message) {
          notify(result.message);
          setLoading(false);
          handleCloseCancel();
        }
      }
    });
  };

  const getAvailability = (duration: number, startDate?: string) => {
    getDasboardAvailability(duration, startDate).then((result) => {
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

  const [fullZoneName, setFullZoneName] = useState<string | null>(null);
  const [offset, setOffset] = useState("");
  const [duration, setDuration] = useState<number>();
  const [openRes, setOpenRes] = useState(false);
  const handleOpenRes = () => setOpenRes(true);
  const handleCloseRes = () => setOpenRes(false);
  const [selectedApt, setSelectedApt] = useState<Appointment>();
  const [dates, setDates] = useState<DateItem[]>([]);
  const [nextStartDate, setNextStartDate] = useState<string>();

  const handleLoadMore = () => {
    if (selectedApt) {
      setLoadngMore(true);
      setDuration(selectedApt.estimatedDuration);
      getAvailability(selectedApt.estimatedDuration, nextStartDate);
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

  const handleRescheduleBtn = (selectedAppountment: Appointment) => {
    setLoading(true);
    setSelectedApt(selectedAppountment);
    handleOpenRes();
    setDuration(selectedAppountment.estimatedDuration);
    getAvailability(selectedAppountment.estimatedDuration, nextStartDate);
  };

  const handleBookAgainBtn = (selectedAppountment: Appointment) => {
    setLoading(true);
    setSelectedApt(selectedAppountment);
    handleOpenBookAgain();
    setDuration(selectedAppountment.estimatedDuration);
    getAvailability(selectedAppountment.estimatedDuration, nextStartDate);
  };

  return (
    <>
      <Card
        variant="outlined"
        sx={{
          transition: "all 0.2s",
          "&:hover": { boxShadow: 4 },
          borderColor: "divider",
        }}
      >
        {/* Header */}
        <CardHeader
          title={
            <Box
              display="flex"
              flexDirection={isMobile ? "column" : "row"}
              justifyContent="space-between"
              alignItems={isMobile ? "flex-start" : "center"}
              gap={isMobile ? 1 : 0}
            >
              {/* Service info */}
              <Box display="flex" alignItems="center" gap={1.5}>
                <Calendar size={20} color={theme.palette.primary.main} />
                <Box>
                  <Typography variant="subtitle1" fontWeight="600">
                    {appointment.packageName.toLocaleUpperCase() ||
                      "Service Type"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {appointment.date} at {appointment.time}
                  </Typography>
                </Box>
              </Box>

              {/* Status badge with icon */}
              <Chip
                icon={config.icon as React.ReactElement}
                label={config.label}
                color={config.color}
                size="small"
                variant="outlined"
              />
            </Box>
          }
        />

        <CardContent>
          {/* Address */}
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <MapPin size={16} />
            <Typography variant="body2" color="text.secondary">
              {appointment.address || "123 Main St, City"}
            </Typography>
          </Box>

          {/* Add-ons */}
          {appointment.addOnsName && appointment.addOnsName.length > 0 && (
            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={1}
              flexWrap="wrap"
            >
              <Sparkles size={16} />
              <Typography variant="body2" color="text.secondary">
                Add-ons:
              </Typography>
              {appointment.addOnsName.map((name, idx) => (
                <Chip
                  key={idx}
                  label={name}
                  size="small"
                  color="secondary"
                  sx={{ mr: 0.5, mb: 0.5 }}
                />
              ))}
            </Box>
          )}

          {/* Duration & Cleaner */}
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            mb={2}
            flexWrap="wrap"
          >
            <Clock size={16} />
            <Typography variant="body2" color="text.secondary">
              {`${Math.round(appointment.estimatedDuration / 60)} hrs`}
            </Typography>
            {appointment.cleaner && (
              <Typography variant="body2" color="text.secondary">
                • Cleaner: {appointment.cleaner}
              </Typography>
            )}
          </Box>

          {message && (
            <Typography variant="subtitle2" color="error" textAlign={"center"}>
              {message}
            </Typography>
          )}

          {/* Progress */}
          {config.showProgress && (
            <Box p={2} bgcolor="action.hover" borderRadius={2} mb={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" fontWeight="500">
                  {appointment.status === "on_the_way"
                    ? "Cleaner is on the way"
                    : "Cleaning in progress"}
                </Typography>
                <Typography color="primary" fontWeight="600">
                  ${appointment.price}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={appointment.status === "on_the_way" ? 30 : 70}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
          )}

          {/* Completed */}
          {appointment.status === "completed" && (
            <Box
              p={2}
              border="1px solid"
              borderColor="success.light"
              bgcolor="success.lighter"
              borderRadius={2}
              mb={2}
            >
              <Typography variant="body2" fontWeight="500" color="success.main">
                Service completed successfully!
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                Total: ${appointment.price}
              </Typography>
            </Box>
          )}

          {/* Actions */}
          {showActions && (
            <Box
              display="flex"
              flexWrap="wrap"
              gap={1.5}
              mt={1}
              flexDirection={isMobile ? "column" : "row"}
            >
              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  handleBookAgainBtn(appointment);
                }}
                startIcon={<Repeat size={16} />}
                fullWidth={isMobile}
              >
                Book Again
              </Button>

              {canReschedule && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    handleRescheduleBtn(appointment);
                  }}
                  startIcon={<Edit size={16} />}
                  fullWidth={isMobile}
                >
                  Reschedule
                </Button>
              )}

              {canCancel && (
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => {
                    handleOpenCancel();
                    setSelectedService({
                      type: `${appointment.serviceType} appointment`,
                      id: appointment.id,
                    });
                  }}
                  startIcon={<X size={16} />}
                  fullWidth={isMobile}
                >
                  Cancel
                </Button>
              )}
            </Box>
          )}
        </CardContent>
      </Card>

      {selectedService && (
        <CancelConfirmationModal
          open={openCancel}
          onClose={handleCloseCancel}
          onConfirm={() => {
            handleCancel(selectedService.id);
          }}
          serviceType={selectedService.type}
          loading={loading}
        />
      )}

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
          isAdmin={false}
        />
      )}

      {selectedApt && duration && (
        <BookAgainModal
          open={openBookAgain}
          onClose={handleCloseBookAgain}
          loadMore={handleLoadMore}
          isLoading={loadingMore}
          dates={dates}
          fullZoneName={fullZoneName}
          offset={offset}
          bookedApt={selectedApt.id}
          duration={duration}
        />
      )}
    </>
  );
}
