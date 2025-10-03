"use client";

import { Chip } from "@mui/material";

type AppointmentStatus =
  | "upcoming"
  | "on_the_way"
  | "in_progress"
  | "completed"
  | "cancelled";

interface StatusBadgeProps {
  status: AppointmentStatus;
  className?: string;
}

const statusConfig: Record<
  AppointmentStatus,
  {
    label: string;
    color:
      | "default"
      | "primary"
      | "secondary"
      | "success"
      | "error"
      | "warning"
      | "info";
  }
> = {
  upcoming: {
    label: "Scheduled",
    color: "info",
  },
  "on_the_way": {
    label: "On the way",
    color: "warning",
  },
  "in_progress": {
    label: "Cleaning in progress",
    color: "primary",
  },
  completed: {
    label: "Completed",
    color: "success",
  },
  cancelled: {
    label: "Cancelled",
    color: "error",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      variant="filled"
      className={className}
      sx={{ fontWeight: 500 }}
    />
  );
}
