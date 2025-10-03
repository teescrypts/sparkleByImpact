"use client";

import { Gift, Sparkles, Calendar } from "lucide-react";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Chip,
  useTheme,
} from "@mui/material";
import { RewardType } from "@/app/types";

interface RewardsCatalogProps {
  currentPoints: number;
  rewards: RewardType[];
  onRedeem: (rewardId: string) => void;
  loading: boolean;
}

export const RewardsCatalog = ({
  currentPoints,
  rewards,
  onRedeem,
  loading,
}: RewardsCatalogProps) => {
  const theme = useTheme();

  const canAfford = (pointsCost: number) => currentPoints >= pointsCost;

  const getCategoryColor = (category: "service" | "discount" | "gift") => {
    switch (category) {
      case "service":
        return theme.palette.primary.main;
      case "discount":
        return theme.palette.success.main;
      case "gift":
        return theme.palette.secondary.main;
      default:
        return theme.palette.text.secondary;
    }
  };

  const getIcon = (category: "service" | "discount" | "gift") => {
    switch (category) {
      case "service":
        return Sparkles;
      case "discount":
        return Calendar;
      case "gift":
        return Gift;
      default:
        return theme.palette.text.secondary;
    }
  };

  return (
    <Card
      sx={{
        boxShadow: theme.shadows[2],
        borderRadius: 2,
      }}
    >
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1}>
            <Gift size={20} color={theme.palette.primary.main} />
            <Typography variant="h6" fontWeight={600}>
              Redeem Points
            </Typography>
          </Box>
        }
      />
      <CardContent>
        <Box display="grid" gap={2}>
          {rewards.map((reward) => {
            const affordable = canAfford(reward.pointsRequired);
            const IconComponent = getIcon(reward.category);

            return (
              <Box
                key={reward._id}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: `1px solid ${
                    affordable && reward.status === "active"
                      ? theme.palette.primary.light
                      : theme.palette.divider
                  }`,
                  bgcolor:
                    affordable && reward.status === "active"
                      ? theme.palette.primary.light + "11"
                      : theme.palette.action.hover,
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    bgcolor:
                      affordable && reward.status === "active"
                        ? theme.palette.primary.light + "22"
                        : undefined,
                  },
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                >
                  <Box display="flex" gap={2} flex={1}>
                    {/* Icon */}
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 2,
                        bgcolor: getCategoryColor(reward.category),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconComponent size={18} color="white" />
                    </Box>

                    {/* Text */}
                    <Box flex={1}>
                      <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {reward.name}
                        </Typography>
                        {reward.status === "coming-soon" && (
                          <Chip
                            label="Coming Soon"
                            size="small"
                            color="default"
                          />
                        )}
                      </Box>

                      <Typography variant="body2" color="text.secondary" mb={1}>
                        {reward.description}
                      </Typography>

                      <Typography
                        variant="body2"
                        fontWeight={600}
                        color="primary"
                      >
                        {reward.pointsRequired.toLocaleString()} points
                      </Typography>
                    </Box>
                  </Box>

                  {/* Redeem Button */}
                  <Button
                    size="small"
                    variant={
                      affordable && reward.status === "active"
                        ? "contained"
                        : "outlined"
                    }
                    disabled={
                      !affordable || reward.status === "coming-soon" || loading
                    }
                    onClick={() => onRedeem(reward._id)}
                  >
                    {reward.status === "coming-soon"
                      ? "Soon"
                      : affordable
                      ? "Redeem"
                      : "Not enough"}
                  </Button>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
};
