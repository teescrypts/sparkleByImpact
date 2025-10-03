import { useActionState, useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { SubmitButton } from "@/app/components/submit-buttton";
import { ActionStateType, AddonType } from "@/app/types";
import notify from "@/app/utils/toast";
import { EditAddOnAction } from "@/app/actions";

interface AddOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  addOn: AddonType;
  category: "residential" | "commercial";
  // onSave: (addOn: AddOn) => void;
}

const initialState: ActionStateType = null;

export function EditAddOn({
  isOpen,
  onClose,
  addOn,
  category,
}: // onSave,
AddOnModalProps) {
  const [state, formAction] = useActionState(EditAddOnAction, initialState);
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
        <DialogTitle>Create New Add-On</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {`Create a new ${category} add-on service.`}
          </DialogContentText>

          <Box sx={{ mt: 2 }}>
            <input defaultValue={addOn._id} name="id" hidden />
            {/* Name */}
            <TextField
              label="Name"
              defaultValue={addOn.name}
              name="name"
              fullWidth
              margin="normal"
            />

            {/* Price + Duration */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" }, // stack on mobile, row on desktop
              }}
            >
              <input defaultValue={category} name="category" hidden />
              <TextField
                type="number"
                label="Price ($)"
                defaultValue={addOn.price}
                name="price"
                margin="normal"
                sx={{ flex: { sm: 2 } }} // wider on desktop
              />
              <Box sx={{ flex: { sm: 1 } }}>
                <TextField
                  type="number"
                  label="Duration (minutes)"
                  defaultValue={addOn.duration}
                  name="duration"
                  margin="normal"
                  fullWidth
                />
              </Box>
            </Box>

            {/* Description */}
            <TextField
              label="Description (Optional)"
              name="description"
              defaultValue={addOn.description}
              fullWidth
              margin="normal"
              multiline
              rows={3}
            />
          </Box>
        </DialogContent>

        {message && (
          <Typography variant="subtitle2" color="error" textAlign={"center"}>
            {message}
          </Typography>
        )}

        <DialogActions sx={{ mt: 2 }}>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <SubmitButton title={"Edit Add on"} isFullWidth={false} />
        </DialogActions>
      </form>
    </Dialog>
  );
}
