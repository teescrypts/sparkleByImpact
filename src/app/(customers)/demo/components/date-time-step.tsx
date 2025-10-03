"use client";

import React, { useEffect, useState } from "react";
import { BookingData } from "./booking-wizard";
import { useScrollableIndex } from "@/app/hooks/use-scrollable-index";
import { convertTo12HourFormat } from "@/app/utils/convert-to-12hrs-format";
import { motion } from "framer-motion";
import DateHeader from "./booking-date/date-header";
import DateScroller from "./booking-date/date-scroller";
import TimeSlotPicker from "./booking-date/time-slot-picker";
import { Box, Grid } from "@mui/material";
import { fetchAvailability } from "@/app/actions";
import { DateTime } from "luxon";
import LoadingComponent from "@/app/components/_loading";
import EmptyState from "@/app/components/empty-state";
import { getDuration } from "@/app/utils/get-duration";
import { getPackagePrice } from "@/app/utils/get-price";

export type DateItem = {
  date: string;
  slots: string[];
};

interface PackageStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  adminId: string | undefined;
}

export const DateTimeStep: React.FC<PackageStepProps> = ({
  bookingData,
  updateBookingData,
  adminId,
}) => {
  const [dates, setDates] = useState<DateItem[] | undefined>();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [nextStartDate, setNextStartDate] = useState<string | undefined>();
  const [fullZoneName, setFullZoneName] = useState<string | null>(null);
  const [offset, setOffset] = useState("");
  const [timeZone, setTimeZone] = useState("");
  const [duration, setDuration] = useState<number>();
  const [packagePrice, setPackagePrice] = useState<number>();
  const [selectedDate, setSelectedDate] = useState<DateItem | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [visibleSlots, setVisibleSlots] = useState(10);

  const { scrollbarRef, currentIndex, handleScrollLeft, handleScrollRight } =
    useScrollableIndex(dates);

  useEffect(() => {
    if (selectedDate && selectedSlot && duration && packagePrice)
      updateBookingData({
        date: selectedDate.date,
        timeSlot: selectedSlot,
        timeZone: timeZone,
        duration,
        packagePrice,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, selectedSlot, duration, packagePrice]);

  useEffect(() => {
    const duration = getDuration(bookingData);
    const packagePrice = getPackagePrice(bookingData);

    if (packagePrice) setPackagePrice(packagePrice);

    if (duration) {
      setDuration(duration.serviceTime + duration.totalAddOnDuration);
      fetchAvailability(
        adminId,
        duration.serviceTime + duration.totalAddOnDuration,
        nextStartDate
      ).then((res) => {
        if (res) {
          if (res.message) {
            setMessage(res.message);
            setDates([]);
          } else {
            const dates = res.availability;
            const timeZone = res.timeZone;
            const nextDate = res.nextStartDate;

            const now = DateTime.now().setZone(timeZone);
            setFullZoneName(now.offsetNameLong);
            setOffset(now.toFormat("ZZZZ"));
            setTimeZone(timeZone!);
            setDates(dates);
            setNextStartDate(nextDate);
          }

          if (res.error) {
            setMessage(res.error);
            setDates([]);
          }
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadMore = () => {
    setLoading(true);

    const duration = getDuration(bookingData);

    if (duration) {
      fetchAvailability(
        adminId,
        duration.serviceTime + duration.totalAddOnDuration,
        nextStartDate
      ).then((res) => {
        if (res) {
          if (res.message) {
            setMessage(res.message);
            setLoading(false);
          } else {
            const dates = res.availability;
            const timeZone = res.timeZone;
            const nextDate = res.nextStartDate;

            const now = DateTime.now().setZone(timeZone);
            setFullZoneName(now.offsetNameLong);
            setOffset(now.toFormat("ZZZZ"));
            setTimeZone(timeZone!);
            setDates((prev) => {
              if (prev) {
                return [...prev, ...dates!];
              }
            });

            setLoading(false);
            setNextStartDate(nextDate);
          }

          if (res.error) {
            setMessage(res.error);
            setLoading(false);
          }
        }
      });
    }
  };

  if (!dates) {
    return <LoadingComponent message="fetching Availability..." />;
  }

  return (
    <div>
      {dates.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Grid container spacing={3} justifyContent="center" mb={4}>
            <DateHeader
              dates={dates}
              currentIndex={currentIndex}
              fullZoneName={fullZoneName}
              offset={offset}
            />

            <DateScroller
              dates={dates}
              currentIndex={currentIndex}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              setSelectedSlot={setSelectedSlot}
              scrollbarRef={scrollbarRef}
              handleScrollLeft={handleScrollLeft}
              handleScrollRight={handleScrollRight}
              loadMore={handleLoadMore}
              isLoading={loading}
            />
          </Grid>
        </motion.div>
      ) : (
        <Box>
          {message ? (
            <EmptyState
              title={message}
              description="Something went wrong. Please try again later"
            />
          ) : (
            <EmptyState
              title="No Available date found."
              description="Please check back later"
            />
          )}
        </Box>
      )}

      {selectedDate && (
        <TimeSlotPicker
          selectedDate={selectedDate}
          selectedSlot={selectedSlot}
          setSelectedSlot={setSelectedSlot}
          visibleSlots={visibleSlots}
          setVisibleSlots={setVisibleSlots}
          convertTo12HourFormat={convertTo12HourFormat}
          // onContinue={handleDateSelect}
          // actionText="CONTINUE"
        />
      )}
    </div>
  );
};
