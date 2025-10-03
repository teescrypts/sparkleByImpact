"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  Button,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { MapPin } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

interface CoverageItem {
  _id?: string;
  name: string;
}

interface ServiceContent {
  description: string;
  coverageItems: CoverageItem[];
  disclaimer?: string;
}

interface ServiceContentModalProps {
  open: boolean;
  onClose: () => void;
  content: ServiceContent | null;
  adminId?: string;
}

export default function ServiceContentModal({
  open,
  onClose,
  content,
  adminId,
}: ServiceContentModalProps) {
  const router = useRouter();
  if (!content) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            p: 1,
          },
        },
      }}
    >
      {/* Title */}
      <DialogTitle sx={{ pb: 1 }}>Service Area Coverage</DialogTitle>

      <DialogContent dividers>
        {/* Description */}
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 3, lineHeight: 1.6 }}
        >
          {content.description}
        </Typography>

        {/* Coverage Items */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Areas We Cover
          </Typography>
          <Paper
            variant="outlined"
            sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: "background.default",
            }}
          >
            <List dense disablePadding>
              {content.coverageItems.map((item) => (
                <ListItem
                  key={item._id || item.name}
                  sx={{
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    "&:last-child": { borderBottom: "none" },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: "primary.main" }}>
                    <MapPin size={18} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.name}
                    slotProps={{
                      primary: { variant: "body1", fontWeight: 500 },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Box>

        {/* Disclaimer */}
        {content.disclaimer && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: "block",
                textAlign: "center",
                fontStyle: "italic",
                mt: 1,
              }}
            >
              {content.disclaimer}
            </Typography>
          </>
        )}
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() =>
            router.push(
              adminId ? `/demo/contact?admin=${adminId}` : `/demo/contact`
            )
          }
          sx={{ textTransform: "none" }}
        >
          Contact Us
        </Button>
        <Button
          variant="contained"
          onClick={onClose}
          sx={{ textTransform: "none" }}
        >
          Got it
        </Button>
      </DialogActions>
    </Dialog>
  );
}
