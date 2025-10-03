"use client";

import { Box, Typography, Chip, Button, Grid } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { parseISO, format } from "date-fns";
import { useTheme } from "@mui/material/styles";

type TimeSlotPickerProps = {
  selectedDate: { date: string; slots: string[] };
  selectedSlot: string;
  setSelectedSlot: (slot: string) => void;
  visibleSlots: number;
  setVisibleSlots: React.Dispatch<React.SetStateAction<number>>;
  convertTo12HourFormat: (slot: string) => string;
  // onContinue: () => void;
  // actionText?: string;
};

export default function TimeSlotPicker({
  selectedDate,
  selectedSlot,
  setSelectedSlot,
  visibleSlots,
  setVisibleSlots,
  convertTo12HourFormat,
  // onContinue,
  // actionText,
}: TimeSlotPickerProps) {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <Box textAlign="center" mb={4}>
        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Typography variant="h6" gutterBottom sx={{ my: 4 }}>
            Time slots for {format(parseISO(selectedDate.date), "PPPP")}:
          </Typography>
        </motion.div>

        {/* Slots */}
        <Grid container spacing={2} justifyContent="center">
          <AnimatePresence>
            {selectedDate.slots.length > 0 ? (
              selectedDate.slots.slice(0, visibleSlots).map((slot, index) => (
                <Grid
                  key={slot}
                  size={{ xs: 6, sm: 4, md: 4 }}
                  display="flex"
                  justifyContent="center"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Chip
                      label={convertTo12HourFormat(slot)}
                      onClick={() => setSelectedSlot(slot)}
                      sx={{
                        px: 2,
                        py: 1,
                        borderRadius: "20px",
                        cursor: "pointer",
                        background:
                          slot === selectedSlot
                            ? theme.palette.primary.main
                            : "default",
                        color: slot === selectedSlot ? "#fff" : "inherit",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </motion.div>
                </Grid>
              ))
            ) : (
              <Typography textAlign={"center"} variant="body1">
                No slots available.
              </Typography>
            )}
          </AnimatePresence>
        </Grid>

        {/* Show More */}
        {visibleSlots < selectedDate.slots.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={() => setVisibleSlots((prev) => prev + 10)}
              sx={{ mt: 2 }}
            >
              Show More
            </Button>
          </motion.div>
        )}

        {/* Book Button */}
        {/* {selectedDate && selectedSlot && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Stack>
              <Button sx={{ my: 4 }} variant="contained" onClick={onContinue}>
                {actionText}
              </Button>
            </Stack>
          </motion.div>
        )} */}
      </Box>
    </motion.div>
  );
}
