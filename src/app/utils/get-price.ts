import {
  BookingData,
  residentialDetails,
  commercialDetails,
} from "../(customers)/demo/components/booking-wizard";
import {
  ResidentialPricingTierType,
  CommercialPricingTierType,
} from "../types";

export const getPackagePrice = (bookingData: BookingData) => {
  const serviceType = bookingData.serviceType;

  if (serviceType === "residential") {
    const pricingTier = bookingData.package
      ?.pricingTiers as ResidentialPricingTierType;

    if (pricingTier) {
      const propertyDetails = bookingData.propertyDetails as residentialDetails;
      const noOfBathAdded = propertyDetails.bathrooms - 1;
      const noOfBedroomAddded = propertyDetails.bedrooms - 1;
      const basePrice = pricingTier.basePrice;
      const pricePerBath = pricingTier.bathroomPrice;
      const pricePerBed = pricingTier.bedroomPrice;

      const packagePrice =
        basePrice +
        noOfBathAdded * pricePerBath +
        noOfBedroomAddded * pricePerBed;

      return packagePrice;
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

      const basePrice = pricingTier.basePrice;

      const pricePerBath = pricingTier.bathroomPrice;
      const pricePerOffice = pricingTier.officePrice;

      const pricePerCubicle = pricingTier.cubiclePrice;
      const pricePerBreakRoom = pricingTier.breakroomPrice;

      const packagePrice =
        basePrice +
        noOfBathAdded * pricePerBath +
        noOfOfficesAddded * pricePerOffice +
        noOfCubiclesAdded * pricePerCubicle +
        noOfBreakRoomsAdded * pricePerBreakRoom;

      return packagePrice;
    }
  }
};
