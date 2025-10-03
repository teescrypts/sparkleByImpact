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
import { ActionStateType, RewardType } from "@/app/types";
import { SubmitButton } from "@/app/components/submit-buttton";
import { EditReward } from "@/app/actions";
import notify from "@/app/utils/toast";

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  reward: RewardType;
}

const initialState: ActionStateType = null;

export function EditRewardModal({ isOpen, onClose, reward }: RewardModalProps) {
  const [state, formAction] = useActionState(EditReward, initialState);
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
        <DialogTitle>Edit Reward</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            Update the reward details below.
          </DialogContentText>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Reward Name */}
            <input name="id" defaultValue={reward._id} hidden />
            <TextField
              label="Reward Name"
              name="name"
              defaultValue={reward.name}
              required
              fullWidth
            />

            {/* Description */}
            <TextField
              label="Description"
              name="description"
              defaultValue={reward.description}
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
              defaultValue={reward.pointsRequired}
              slotProps={{ htmlInput: { min: 1 } }}
              required
              fullWidth
            />

            <TextField
              defaultValue={reward.category}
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
              select
              label="Status"
              name="status"
              defaultValue={reward.status}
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
          <SubmitButton title={"Update Reward"} isFullWidth={false} />
        </DialogActions>
      </form>
    </Dialog>
  );
}
