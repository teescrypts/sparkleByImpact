import { Dispatch, useState } from "react";
import { Button, IconButton, Typography, Box } from "@mui/material";
import { Clock, Plus, Trash2 } from "lucide-react";
import { deleteTimeSlot } from "@/app/actions";
import notify from "@/app/utils/toast";
import { TimeSlotDialog } from "./time-slot-dialogue";

export interface TimeSlot {
  id: string;
  start: string;
  end: string;
  enabled: boolean;
}

interface TimeSlotManagerProps {
  dayName: string;
  timeSlots: TimeSlot[];
  setMessage: Dispatch<React.SetStateAction<string>>;
}

export function TimeSlotManager({
  dayName,
  timeSlots,
  setMessage,
}: TimeSlotManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deletingTimeSlot, setDeletingTimeSlot] = useState(false);

  const handleDelete = async (dayname: string, slotId: string) => {
    setDeletingTimeSlot(true);
    const result = await deleteTimeSlot(dayname, slotId);

    if (result.error) {
      setMessage(result.error);
      setDeletingTimeSlot(false);
    }

    if (result.message) {
      notify(result.message);
      setDeletingTimeSlot(false);
    }
  };

  return (
    <Box ml={3} mt={2}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={1}
      >
        <Typography variant="body2" color="text.secondary">
          Time Slots:
        </Typography>
        <Button
          size="small"
          startIcon={<Plus size={14} />}
          onClick={() => setIsDialogOpen(true)}
        >
          Add Slot
        </Button>
      </Box>

      {timeSlots.map((slot) => (
        <Box
          key={slot.id}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          p={1}
          mb={1}
          border="1px solid"
          borderColor="divider"
          borderRadius={1}
        >
          {/* <Switch
            checked={slot.enabled}
            onChange={() => onToggleTimeSlot(dayIndex, slot.id)}
            size="small"
          /> */}
          <Clock size={16} style={{ opacity: 0.6 }} />
          <Typography variant="body2" flex={1} ml={1}>
            {slot.start} - {slot.end}
          </Typography>
          <Box display="flex" gap={0.5}>
            {/* <IconButton size="small" onClick={() => openEditDialog(slot)}>
              <Edit size={14} />
            </IconButton> */}
            <IconButton
              disabled={deletingTimeSlot}
              size="small"
              onClick={() => handleDelete(dayName.toLocaleLowerCase(), slot.id)}
              color="error"
            >
              <Trash2 size={14} />
            </IconButton>
          </Box>
          {/* <Chip
            label={slot.enabled ? "Available" : "Unavailable"}
            size="small"
            color={slot.enabled ? "success" : "default"}
            variant={slot.enabled ? "filled" : "outlined"}
          /> */}
        </Box>
      ))}

      {timeSlots.length === 0 && (
        <Box textAlign="center" py={3} color="text.secondary">
          <Clock size={28} style={{ opacity: 0.5, marginBottom: 8 }} />
          <Typography variant="body2">No time slots configured</Typography>
        </Box>
      )}

      {/* Dialog for create/edit */}
      <TimeSlotDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        dayName={dayName}
      />
    </Box>
  );
}
