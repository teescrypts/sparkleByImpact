"use client";

import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import {
  Edit,
  Clock,
  DollarSign,
  CheckCircle,
  Pause,
  Play,
} from "lucide-react";
import { CommercialPackageType, ResidentialPackageType } from "@/app/types";

interface PackageCardProps {
  package: ResidentialPackageType | CommercialPackageType;
  category: "residential" | "commercial";
  onEdit: () => void;
  onPause: () => void;
}

export function PackageCard({
  package: pkg,
  category,
  onEdit,
  onPause,
}: PackageCardProps) {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <Card
      sx={{
        transition: "all 0.2s ease-in-out",
        border: 1,
        borderColor: pkg.active ? "divider" : "error.main",
        "&:hover": {
          boxShadow: 6,
          transform: "translateY(-2px)",
        },
        // make card act like group
        "&:hover .hover-actions": {
          opacity: 1,
          transform: "translateY(0)",
        },
      }}
    >
      {/* Header */}
      <CardHeader
        sx={{ pb: 1 }}
        title={
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Box>
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                {pkg.name}
              </Typography>
              <Chip
                label={category}
                size="small"
                color={category === "residential" ? "primary" : "secondary"}
                sx={{ fontSize: "0.7rem", textTransform: "capitalize" }}
              />
            </Box>

            <Box
              className="hover-actions"
              sx={{
                display: "flex",
                gap: 1,
                opacity: 0,
                transform: "translateY(-4px)",
                transition: "all 0.25s ease-in-out",
              }}
            >
              <Tooltip title="Edit package">
                <IconButton
                  size="small"
                  onClick={onEdit}
                  sx={{
                    height: 32,
                    width: 32,
                    color: "text.secondary",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    },
                  }}
                >
                  <Edit size={16} />
                </IconButton>
              </Tooltip>

              <Tooltip title="Pause Package">
                <IconButton
                  size="small"
                  onClick={onPause}
                  sx={{
                    height: 32,
                    width: 32,
                    color: "text.secondary",
                    "&:hover": {
                      bgcolor: pkg.active ? "error.main" : "success.main",
                      color: "error.contrastText",
                    },
                  }}
                >
                  {pkg.active ? <Pause size={16} /> : <Play size={16} />}
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        }
        subheader={
          pkg.description && (
            <Typography variant="body2" color="text.secondary">
              {pkg.description}
            </Typography>
          )
        }
      />

      {/* Content */}
      <CardContent sx={{ pt: 1 }}>
        {/* Services */}
        <Box mb={2}>
          <Typography
            variant="subtitle2"
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
          >
            <CheckCircle size={16} style={{ color: "green" }} />
            Included Services ({pkg.services.length})
          </Typography>
          <List dense disablePadding>
            {pkg.services.slice(0, 4).map((service) => (
              <ListItem key={service._id} disableGutters sx={{ pl: 0 }}>
                <ListItemIcon sx={{ minWidth: 16 }}>
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: "primary.main",
                      borderRadius: "50%",
                      mt: 1,
                    }}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={service.name}
                  slotProps={{
                    primary: {
                      variant: "body2",
                      color: "text.secondary",
                    },
                  }}
                />
              </ListItem>
            ))}
            {pkg.services.length > 4 && (
              <Typography variant="body2" color="text.secondary" ml={3}>
                +{pkg.services.length - 4} more services...
              </Typography>
            )}
          </List>
        </Box>

        {/* Pricing & Time */}
        <Divider sx={{ my: 2 }} />
        <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
          <Box>
            <Typography
              variant="body2"
              fontWeight={500}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <DollarSign size={16} style={{ color: "green" }} />
              Starting Price
            </Typography>
            <Typography variant="h6" color="primary">
              ${Math.min(...pkg.pricingTiers.map((t) => t.basePrice))}
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="body2"
              fontWeight={500}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <Clock size={16} style={{ color: "#0288d1" }} />
              Estimated Time
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              {formatTime(Math.min(...pkg.pricingTiers.map((t) => t.baseTime)))}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
