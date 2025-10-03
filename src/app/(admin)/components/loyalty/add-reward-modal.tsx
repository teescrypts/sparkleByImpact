import { useState, useEffect, useActionState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  TextField,
  Button,
  MenuItem,
  Box,
  Typography,
} from "@mui/material";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType } from "@/app/types";
import { AddReward } from "@/app/actions";
import notify from "@/app/utils/toast";

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialState: ActionStateType = null;

export function AddRewardModal({ isOpen, onClose }: RewardModalProps) {
  const [state, formAction] = useActionState(AddReward, initialState);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state) {
      if (state.error) {
        setMessage(state.error);
      }

      if (state.message) {
        notify(state.message);
        onClose();
      }
    }
  }, [state, onClose]);

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <form action={formAction}>
        <DialogTitle>Add New Reward</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            Create a new reward for your loyalty program.
          </DialogContentText>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Reward Name */}
            <TextField
              label="Reward Name"
              name="name"
              placeholder="e.g., Free Deep Clean"
              required
              fullWidth
            />

            {/* Description */}
            <TextField
              label="Description"
              name="description"
              placeholder="Describe what the customer gets with this reward..."
              multiline
              rows={3}
              required
              fullWidth
            />

            {/* Points Required */}
            <TextField
              label="Points Required"
              type="number"
              name="pointsRequired"
              placeholder="e.g., 200"
              slotProps={{ htmlInput: { min: 1 } }}
              required
              fullWidth
            />

            <TextField
              defaultValue={"service"}
              select
              label="Category"
              name="category"
              fullWidth
            >
              <MenuItem value="service">Service</MenuItem>
              <MenuItem value="discount">Discount</MenuItem>
              <MenuItem value="gift">Gift</MenuItem>
            </TextField>

            {/* Status */}
            <TextField
              defaultValue={"active"}
              select
              label="Status"
              name="status"
              fullWidth
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="coming-soon">Coming Soon</MenuItem>
            </TextField>
          </Box>
        </DialogContent>

        {message && (
          <Typography variant="subtitle2" color="error" textAlign={"center"}>
            {message}
          </Typography>
        )}

        <DialogActions>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <SubmitButton title={"Add Reward"} isFullWidth={false} />
        </DialogActions>
      </form>
    </Dialog>
  );
}
