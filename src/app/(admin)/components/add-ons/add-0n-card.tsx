import { Clock, DollarSign, Edit, Pause, Play, Trash2 } from "lucide-react";
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Chip,
  IconButton,
  Box,
} from "@mui/material";
import { AddonType } from "@/app/types";

interface AddOnCardProps {
  addOn: AddonType;
  onEdit: () => void;
  onDelete: () => void;
  onActiveUpdate: () => void;
}

export function AddOnCard({
  addOn,
  onEdit,
  onDelete,
  onActiveUpdate,
}: AddOnCardProps) {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h`;
    return `${mins}m`;
  };

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <CardHeader
        title={
          <Box
            display="flex"
            alignItems="flex-start"
            justifyContent="space-between"
          >
            <Box flex={1}>
              <Typography variant="h6">{addOn.name}</Typography>
              <Chip
                label={addOn.category}
                size="small"
                color="default"
                sx={{ textTransform: "capitalize", mt: 0.5 }}
              />
            </Box>
            <Box display="flex" gap={1} ml={2}>
              <IconButton
                size="small"
                onClick={onEdit}
                sx={{
                  height: 32,
                  width: 32,
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                <Edit size={18} />
              </IconButton>
              <IconButton
                size="small"
                onClick={onDelete}
                sx={{
                  height: 32,
                  width: 32,
                  color: "error.main",
                  "&:hover": {
                    bgcolor: "error.light",
                    color: "error.dark",
                  },
                }}
              >
                <Trash2 size={18} />
              </IconButton>

              <IconButton
                size="small"
                onClick={onActiveUpdate}
                sx={{
                  height: 32,
                  width: 32,
                  color: addOn.active ? "error.main" : "secondary.main",
                  "&:hover": {
                    bgcolor: addOn.active ? "error.light" : "success.main",
                    color: addOn.active ? "error.dark" : "primary.main",
                  },
                }}
              >
                {addOn.active ? <Pause size={18} /> : <Play size={18} />}
              </IconButton>
            </Box>
          </Box>
        }
        subheader={
          addOn.description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {addOn.description}
            </Typography>
          )
        }
        sx={{ pb: 1 }}
      />

      {/* Content */}
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
          {/* Price */}
          <Box display="flex" alignItems="center" gap={1}>
            <DollarSign size={18} strokeWidth={1.5} color="gray" />
            <Box>
              <Typography variant="body2" color="text.secondary">
                Price
              </Typography>
              <Typography variant="subtitle2" fontWeight="600">
                ${addOn.price}
              </Typography>
            </Box>
          </Box>

          {/* Duration */}
          <Box display="flex" alignItems="center" gap={1}>
            <Clock size={18} strokeWidth={1.5} color="gray" />
            <Box>
              <Typography variant="body2" color="text.secondary">
                Duration
              </Typography>
              <Typography variant="subtitle2" fontWeight="600">
                {formatDuration(addOn.duration)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
