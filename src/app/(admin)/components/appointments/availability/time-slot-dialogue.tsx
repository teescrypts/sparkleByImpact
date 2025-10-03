import { addHour } from "@/app/actions";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType } from "@/app/types";
import notify from "@/app/utils/toast";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { useState, useEffect, useActionState } from "react";

interface TimeSlotDialogProps {
  open: boolean;
  onClose: () => void;
  dayName: string;
}

const initialState: ActionStateType = null;

export function TimeSlotDialog({
  open,
  onClose,
  dayName,
}: TimeSlotDialogProps) {
  const [message, setMessage] = useState("");
  const [state, formAction] = useActionState(addHour, initialState);

  useEffect(() => {
    if (state) {
      if ("ok" in state && state.ok) {
        onClose();
        notify(state.message);
      } else if ("error" in state) {
        setMessage(state.error);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <Dialog open={open} onClose={onClose}>
      <form action={formAction}>
        <DialogTitle>Create Time Slot – {dayName}</DialogTitle>
        <Divider />
        <DialogContent>
          <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2} mt={1}>
            <input
              name="day"
              hidden
              defaultValue={dayName.toLocaleLowerCase()}
            />
            <TextField
              label="Start Time"
              type="time"
              name="from"
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
            <TextField
              name="to"
              label="End Time"
              type="time"
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
          </Box>

          {message && (
            <Typography textAlign={"center"} color="error" variant="subtitle2">
              {message}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <SubmitButton title="create" isFullWidth={false} />
        </DialogActions>
      </form>
    </Dialog>
  );
}
