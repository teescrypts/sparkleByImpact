// import React, { useState } from "react";
// import { useScrollableIndex } from "@/app/hooks/use-scrollable-index";

// import { motion } from "framer-motion";
// import { Grid } from "@mui/material";
// import { convertTo12HourFormat } from "@/app/utils/convert-to-12hrs-format";
// import DateHeader from "./date-header";
// import DateScroller from "./date-scroller";
// import TimeSlotPicker from "./time-slot-picker";

// export type DateItem = {
//   date: string;
//   slots: string[];
// };

// function BookingDateAndTime({
//   dates,
//   fullZoneName,
//   offset,
// }: {
//   dates: DateItem[];
//   fullZoneName: string | null;
//   offset: string;
// }) {
//   const { scrollbarRef, currentIndex, handleScrollLeft, handleScrollRight } =
//     useScrollableIndex(dates);
//   const [selectedDate, setSelectedDate] = useState<DateItem | null>(null);
//   const [selectedSlot, setSelectedSlot] = useState("");
//   const [open, setOpen] = useState(false);
//   const [visibleSlots, setVisibleSlots] = useState(10);

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   return (
//     <div>
//       {dates.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <Grid container spacing={3} justifyContent="center" mb={4}>
//             <DateHeader
//               dates={dates}
//               currentIndex={currentIndex}
//               fullZoneName={fullZoneName}
//               offset={offset}
//             />

//             <DateScroller
//               dates={dates}
//               currentIndex={currentIndex}
//               selectedDate={selectedDate}
//               setSelectedDate={setSelectedDate}
//               setSelectedSlot={setSelectedSlot}
//               scrollbarRef={scrollbarRef}
//               handleScrollLeft={handleScrollLeft}
//               handleScrollRight={handleScrollRight}
//               loadMore={function (): void {
//                 throw new Error("Function not implemented.");
//               }}
//               isLoading={false}
//             />
//           </Grid>
//         </motion.div>
//       )}

//       {selectedDate && (
//         <TimeSlotPicker
//           selectedDate={selectedDate}
//           selectedSlot={selectedSlot}
//           setSelectedSlot={setSelectedSlot}
//           visibleSlots={visibleSlots}
//           setVisibleSlots={setVisibleSlots}
//           convertTo12HourFormat={convertTo12HourFormat}
//           onContinue={handleOpen}
//           actionText="CONTINUE"
//         />
//       )}
//     </div>
//   );
// }

// export default BookingDateAndTime;
