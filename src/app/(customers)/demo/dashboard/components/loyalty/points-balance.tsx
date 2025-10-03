"use client";

import { Star, TrendingUp } from "lucide-react";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
  useTheme,
} from "@mui/material";

interface PointsBalanceProps {
  currentPoints: number;
  lifetimePoints: number;
}

export const PointsBalance = ({
  currentPoints,
  lifetimePoints,
}: PointsBalanceProps) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        color: "white",
        border: "none",
        boxShadow: theme.shadows[6],
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: 4 }}>
        {/* Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box display="flex" alignItems="center" gap={1.5}>
            <Star size={24} style={{ fill: "white", color: "white" }} />
            <Typography variant="h6" fontWeight={600}>
              Your Points
            </Typography>
          </Box>
          <TrendingUp size={20} color="rgba(255,255,255,0.8)" />
        </Box>

        {/* Current Points */}
        <Box mb={2}>
          <Typography variant="h4" fontWeight="bold">
            {currentPoints.toLocaleString()}
          </Typography>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
            Available Points
          </Typography>
        </Box>

        {/* Lifetime Points */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.3)", my: 2 }} />
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
            Lifetime Earned
          </Typography>
          <Typography variant="subtitle1" fontWeight="600">
            {lifetimePoints.toLocaleString()}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
