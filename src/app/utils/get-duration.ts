import {
  BookingData,
  commercialDetails,
  residentialDetails,
} from "../(customers)/demo/components/booking-wizard";
import {
  ResidentialPricingTierType,
  CommercialPricingTierType,
} from "../types";

export const getDuration = (bookingData: BookingData) => {
  const serviceType = bookingData.serviceType;

  if (serviceType === "residential") {
    const pricingTier = bookingData.package
      ?.pricingTiers as ResidentialPricingTierType;

    if (pricingTier) {
      const propertyDetails = bookingData.propertyDetails as residentialDetails;
      const noOfBathAdded = propertyDetails.bathrooms - 1;
      const noOfBedroomAddded = propertyDetails.bedrooms - 1;
      const baseTime = pricingTier.baseTime;
      const timePerBath = pricingTier.bathroomTime;
      const timePerBed = pricingTier.bedroomTime;

      const serviceTime =
        baseTime + noOfBathAdded * timePerBath + noOfBedroomAddded * timePerBed;

      const addOns = bookingData.addOns;

      const totalAddOnDuration = addOns.reduce(
        (sum, addOn) => sum + addOn.duration,
        0
      );

      const duration = { serviceTime, totalAddOnDuration };
      return duration;
    }
  } else {
    const pricingTier = bookingData.package
      ?.pricingTiers as CommercialPricingTierType;

    if (pricingTier) {
      const propertyDetails = bookingData.propertyDetails as commercialDetails;
      const noOfBathAdded = propertyDetails.bathrooms - 1;
      const noOfOfficesAddded = propertyDetails.offices - 1;

      let noOfBreakRoomsAdded = propertyDetails.breakRooms - 1;
      let noOfCubiclesAdded = propertyDetails.cubicles - 1;

      if (noOfBreakRoomsAdded < 0) {
        noOfBreakRoomsAdded = 0;
      }

      if (noOfCubiclesAdded < 0) {
        noOfCubiclesAdded = 0;
      }

      const baseTime = pricingTier.baseTime;

      const timePerBath = pricingTier.bathroomTime;
      const timePerOffice = pricingTier.officePrice;

      const timePerCubicle = pricingTier.cubicleTime;
      const timePerBreakRoom = pricingTier.breakroomTime;

      const serviceTime =
        baseTime +
        noOfBathAdded * timePerBath +
        noOfOfficesAddded * timePerOffice +
        noOfCubiclesAdded * timePerCubicle +
        noOfBreakRoomsAdded * timePerBreakRoom;

      const addOns = bookingData.addOns;

      const totalAddOnDuration = addOns.reduce(
        (sum, addOn) => sum + addOn.duration,
        0
      );

      const duration = { serviceTime, totalAddOnDuration };
      return duration;
    }
  }
};
