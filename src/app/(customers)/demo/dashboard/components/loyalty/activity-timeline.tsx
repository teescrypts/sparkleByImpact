import { Calendar, Plus, Minus, Gift } from "lucide-react";
import { Card, CardHeader, CardContent, Typography, Box } from "@mui/material";

interface Activity {
  id: string;
  type: "earned" | "redeemed" | "bonus";
  points: number;
  description: string;
  date: string;
}

interface ActivityTimelineProps {
  activities?: Activity[];
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "earned",
    points: 150,
    description: "Regular cleaning service completed",
    date: "2024-01-15",
  },
  {
    id: "2",
    type: "bonus",
    points: 500,
    description: "Friend Sarah completed first booking",
    date: "2024-01-12",
  },
  {
    id: "3",
    type: "redeemed",
    points: -800,
    description: "20% discount applied to next service",
    date: "2024-01-10",
  },
  {
    id: "4",
    type: "earned",
    points: 150,
    description: "Regular cleaning service completed",
    date: "2024-01-08",
  },
  {
    id: "5",
    type: "earned",
    points: 300,
    description: "Deep cleaning service completed",
    date: "2024-01-03",
  },
];

const getActivityIcon = (type: Activity["type"]) => {
  switch (type) {
    case "earned":
      return <Plus size={16} color="green" />;
    case "redeemed":
      return <Minus size={16} color="red" />;
    case "bonus":
      return <Gift size={16} color="#1976d2" />;
    default:
      return <Calendar size={16} color="gray" />;
  }
};

const getPointsDisplay = (points: number, type: Activity["type"]) => {
  const sign = type === "redeemed" ? "" : "+";
  const color = type === "redeemed" ? "error.main" : "success.main";
  return (
    <Typography variant="body2" fontWeight="bold" color={color}>
      {sign}
      {points.toLocaleString()}
    </Typography>
  );
};

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const ActivityTimeline = ({
  activities = mockActivities,
}: ActivityTimelineProps) => {
  return (
    <Card sx={{ boxShadow: 3 }}>
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1}>
            <Calendar size={20} color="#1976d2" />
            <Typography variant="h6">Recent Activity</Typography>
          </Box>
        }
      />
      <CardContent>
        <Box sx={{ position: "relative", pl: 3 }}>
          {/* Vertical line */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 12,
              bottom: 0,
              width: "2px",
              bgcolor: "divider",
            }}
          />
          {mockActivities.map((activity, index) => (
            <Box
              key={activity.id}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                mb: index === activities.length - 1 ? 0 : 3,
                position: "relative",
              }}
            >
              {/* Icon */}
              <Box
                sx={{
                  zIndex: 1,
                  bgcolor: "background.paper",
                  border: "2px solid",
                  borderColor: "divider",
                  borderRadius: "50%",
                  p: 0.5,
                  mr: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {getActivityIcon(activity.type)}
              </Box>

              {/* Content */}
              <Box flex={1}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={0.5}
                >
                  <Typography variant="body2" fontWeight={500}>
                    {activity.description}
                  </Typography>
                  {getPointsDisplay(activity.points, activity.type)}
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {formatDate(activity.date)}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
