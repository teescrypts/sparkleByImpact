"use client";

import { Scrollbar } from "@/app/components/scrollbar";
import ChevronLeft from "@/app/icons/untitled-ui/duocolor/chevron-left";
import ChevronRight from "@/app/icons/untitled-ui/duocolor/chevron-right";
import {
  Box,
  Card,
  CardContent,
  Grid,
  IconButton,
  Typography,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { format, parseISO } from "date-fns";
import { motion } from "framer-motion";
import { LucideMoreHorizontal } from "lucide-react";
import React from "react";

type DateItem = {
  date: string;
  slots: string[]; // adjust type for your slot data
};

type DateScrollerProps = {
  dates: DateItem[];
  currentIndex: number;
  selectedDate: DateItem | null;
  setSelectedDate: (date: DateItem) => void;
  setSelectedSlot: (slot: string) => void;
  scrollbarRef: React.RefObject<any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  handleScrollLeft: () => void;
  handleScrollRight: () => void;
  loadMore: () => void; // function to fetch next 7 days
  isLoading: boolean;
};

export default function DateScroller({
  dates,
  currentIndex,
  selectedDate,
  setSelectedDate,
  setSelectedSlot,
  scrollbarRef,
  handleScrollLeft,
  handleScrollRight,
  loadMore,
  isLoading,
}: DateScrollerProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        mb: 2,
      }}
    >
      {/* Left Scroll Button */}
      <IconButton onClick={handleScrollLeft} disabled={currentIndex === 0}>
        <ChevronLeft />
      </IconButton>

      {/* Scrollable Dates */}
      <Scrollbar
        ref={scrollbarRef}
        style={{ width: "100%", overflowX: "auto" }}
      >
        <Grid container wrap="nowrap" spacing={2}>
          {dates.map((date, index) => {
            const isSelected = selectedDate?.date === date.date;
            const hasSlots = date.slots.length > 0;

            return (
              <Grid
                key={index}
                sx={{
                  flex: "0 0 auto",
                  textAlign: "center",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Card
                    sx={{
                      minWidth: 80,
                      cursor: hasSlots ? "pointer" : "not-allowed",
                      backgroundColor: hasSlots
                        ? isSelected
                          ? theme.palette.primary.main
                          : theme.palette.grey[100]
                        : theme.palette.grey[200],
                      color: hasSlots
                        ? isSelected
                          ? "white"
                          : "black"
                        : theme.palette.grey[500],
                      border: isSelected
                        ? `2px solid ${theme.palette.primary.dark}`
                        : "1px solid #ccc",
                      opacity: hasSlots ? 1 : 0.6,
                      boxShadow: isSelected ? 3 : 1,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        boxShadow: hasSlots ? 4 : 1,
                        backgroundColor:
                          hasSlots && !isSelected
                            ? theme.palette.grey[200]
                            : undefined,
                      },
                      borderRadius: 2,
                    }}
                    onClick={() => {
                      if (hasSlots) {
                        setSelectedDate(date);
                        setSelectedSlot("");
                      }
                    }}
                  >
                    <CardContent>
                      <Box textAlign="center">
                        <Typography variant="subtitle1" fontWeight="bold">
                          {format(parseISO(date.date), "d")}
                        </Typography>
                        <Typography variant="subtitle2">
                          {format(parseISO(date.date), "EEE")}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}

          {/* Load More Button */}
          <Grid
            sx={{
              flex: "0 0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: 2,
            }}
          >
            <Card
              sx={{
                minWidth: 80,
                height: "100%",
                cursor: isLoading ? "not-allowed" : "pointer",
                backgroundColor: theme.palette.grey[100],
                color: "black",
                border: "1px dashed #ccc",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 2,
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: theme.palette.grey[200],
                  boxShadow: 2,
                },
              }}
              onClick={loadMore}
            >
              <CardContent sx={{ py: 2 }}>
                {isLoading ? (
                  <CircularProgress size={20} />
                ) : (
                  <LucideMoreHorizontal />
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Scrollbar>

      {/* Right Scroll Button */}
      <IconButton
        onClick={handleScrollRight}
        disabled={currentIndex === dates.length - 1}
      >
        <ChevronRight />
      </IconButton>
    </Box>
  );
}
