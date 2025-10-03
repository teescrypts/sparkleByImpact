import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Checkbox,
  Box,
  Chip,
} from "@mui/material";
import { PlusCircle } from "lucide-react";
import { BookingData } from "./booking-wizard";
import { AddonType } from "@/app/types";
import { fetchAddons } from "@/app/actions";
import LoadingComponent from "@/app/components/_loading";

interface AddOnsStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  adminId: string | undefined;
  serviceType: "residential" | "commercial" | null;
}

export const AddOnsStep: React.FC<AddOnsStepProps> = ({
  bookingData,
  updateBookingData,
  adminId,
  serviceType,
}) => {
  const [addOns, setAddOns] = useState<AddonType[] | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (serviceType) {
      fetchAddons(adminId, serviceType).then((res) => {
        if (res) {
          if (res.addOns) setAddOns(res.addOns);

          if (res.error) setMessage(res.error);
        }
      });
    }
  }, [adminId, serviceType]);

  const toggleAddOn = (addOn: AddonType, price: number) => {
    const currentAddOns = bookingData.addOns || [];
    let newAddOns: {
      id: string;
      name: string;
      duration: number;
      price: number;
    }[];
    let newTotal: number;

    const extAddOn = currentAddOns.find(
      (extAddOn) => extAddOn.id === addOn._id
    );

    if (extAddOn) {
      newAddOns = currentAddOns.filter((extAddOn) => extAddOn.id !== addOn._id);
      newTotal = bookingData.addOnTotal - price;
    } else {
      newAddOns = [
        ...currentAddOns,
        {
          name: addOn.name,
          id: addOn._id,
          duration: addOn.duration,
          price: addOn.price,
        },
      ];
      newTotal = bookingData.addOnTotal + price;
    }

    updateBookingData({
      addOns: newAddOns,
      addOnTotal: newTotal,
    });
  };

  const selectedCount = bookingData.addOns?.length || 0;
  const totalPrice = bookingData.addOnTotal || 0;

  if (!addOns) {
    return <LoadingComponent message="Fetching Add-ons..." />;
  }

  return (
    <Box>
      <Box textAlign="center" mb={3}>
        <Typography color="text.secondary" mb={1}>
          Enhance your cleaning service with these optional add-ons
        </Typography>
        {selectedCount > 0 && (
          <Chip
            label={`${selectedCount} add-on${
              selectedCount !== 1 ? "s" : ""
            } selected (+$${totalPrice})`}
            color="primary"
            variant="outlined"
          />
        )}
      </Box>

      {message && (
        <Typography variant="subtitle2" color="error" textAlign={"center"}>
          {message}
        </Typography>
      )}

      <Grid container spacing={2}>
        {addOns.map((addOn) => {
          const isSelected = bookingData.addOns.find(
            (extAddOn) => extAddOn.id === addOn._id
          )
            ? true
            : false;

          return (
            <Grid size={{ xs: 12, md: 6 }} key={addOn._id}>
              <Card
                onClick={() => toggleAddOn(addOn, addOn.price)}
                sx={{
                  cursor: "pointer",
                  border: isSelected ? "2px solid" : "1px solid",
                  borderColor: isSelected ? "primary.main" : "divider",
                  bgcolor: isSelected ? "primary.lighter" : "background.paper",
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 3,
                  },
                }}
              >
                <CardContent sx={{ display: "flex", alignItems: "flex-start" }}>
                  <Checkbox checked={isSelected} sx={{ mr: 2, mt: 0.5 }} />
                  <Box flex={1}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "primary.main",
                          color: "white",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mr: 1.5,
                        }}
                      >
                        <PlusCircle size={16} />
                      </Box>
                      <Typography fontWeight={600}>{addOn.name}</Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      gutterBottom
                    >
                      {addOn.description}
                    </Typography>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography fontWeight={600} color="primary">
                        +${addOn.price}
                      </Typography>
                      {isSelected && (
                        <Chip label="Added" size="small" color="success" />
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {selectedCount === 0 && (
        <Card sx={{ p: 3, mt: 3, textAlign: "center", bgcolor: "grey.50" }}>
          <Typography variant="body2" color="text.secondary">
            No add-ons selected. You can always add them later or skip this step
            to continue.
          </Typography>
        </Card>
      )}
    </Box>
  );
};
