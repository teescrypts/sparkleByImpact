import { ServiceTypeWithTempId } from "./(admin)/components/packages/edit-residential";

interface actionStateOk {
  ok?: boolean;
  message: string;
}
interface actionStateErr {
  error: string;
}

export interface TimeSlot {
  _id: string;
  from: string;
  to: string;
}

export interface OpeningHoursType {
  id: string;
  monday: TimeSlot[];
  tuesday: TimeSlot[];
  wednesday: TimeSlot[];
  thursday: TimeSlot[];
  friday: TimeSlot[];
  saturday: TimeSlot[];
  sunday: TimeSlot[];
  availability: "available" | "unavailable";
}

export interface ServiceType {
  _id: string;
  name: string;
}

export interface ResidentialPricingTierType {
  _id: string;
  size: string;
  basePrice: number;
  baseTime: number;
  bedroomPrice: number;
  bedroomTime: number;
  bathroomPrice: number;
  bathroomTime: number;
}

export interface CommercialPricingTierType {
  _id: string;
  size: string;
  basePrice: number;
  baseTime: number;
  officePrice: number;
  officeTime: number;
  cubiclePrice: number;
  cubicleTime: number;
  bathroomPrice: number;
  bathroomTime: number;
  breakroomPrice: number;
  breakroomTime: number;
}

export interface ResidentialPackageType {
  _id: string;
  name: string;
  description: string;
  category: "residential";
  services: ServiceType[];
  pricingTiers: ResidentialPricingTierType[];
  admin: string; // ObjectId as string
  active: boolean;
  __v: number;
  createdAt: string; // could be Date if parsed
  updatedAt: string;
}

export interface CommercialPackageType {
  _id: string;
  name: string;
  category: "commercial";
  description: string;
  services: ServiceType[];
  pricingTiers: CommercialPricingTierType[];
  admin: string; // ObjectId string
  active: boolean;
  __v: number;
  createdAt: string; // could be Date if parsed
  updatedAt: string;
}

export type PackageResponse =
  | {
      type: "residential";
      count: number;
      packages: ResidentialPackageType[];
    }
  | {
      type: "commercial";
      count: number;
      packages: CommercialPackageType[];
    };

export interface ResidentialEdit {
  name: string;
  description: string;
  category: string;
  services: ServiceTypeWithTempId[];
  pricingTiers: ResidentialPricingTierType[];
  active: boolean;
}

export interface CommercialEdit {
  name: string;
  category: string;
  description: string;
  services: ServiceTypeWithTempId[];
  pricingTiers: CommercialPricingTierType[];
  active: boolean;
}

export interface AddonType {
  _id: string;
  name: string;
  category: string;
  description?: string;
  price: number;
  duration: number;
  active: boolean;
}

export interface AddonReqType {
  name: string;
  category: string;
  description?: string;
  price: number;
  duration: number;
}

export interface RewardType {
  _id: string;
  name: string;
  description?: string;
  pointsRequired: number;
  status: "active" | "coming-soon";
  category: "service" | "discount" | "gift";
}

export interface SettingsType {
  programActive: boolean;
  pointsPerReferral: number;
  minAppointmentsPerMonth: number;
  pointsForThreshold: number;
  rewards: RewardType[];
}

export interface BlogType {
  _id?: string;
  title?: string;
  shortDescription?: string;
  author?: string;
  estReadTime?: number;
  cover: {
    url: string;
    fileName: string;
    imageId: string;
  } | null;
  content?: string;
  status: "Draft" | "Published";
}

export interface BlogType {
  _id?: string;
  title?: string;
  shortDescription?: string;
  author?: string;
  estReadTime?: number;
  cover: {
    url: string;
    fileName: string;
    imageId: string;
  } | null;
  content?: string;
  status: "Draft" | "Published";
}

export interface BlogPostResponse {
  _id: string;
  title: string;
  shortDescription: string;
  cover: { url: string };
  createdAt: string;
}

export interface ServiceAreaType {
  description: string;
  coverageItems: { _id: string; name: string }[];
  disclaimer?: string;
}

export interface CustomerDataReq {
  fname: string;
  lname: string;
  email: string;
  phone: string;
  password: string;
  refCode?: string;
}

// Transaction type (simplified — adjust based on your actual schema)
export interface PointTransactionType {
  _id: string;
  type: "earn" | "redeem";
  source: "booking" | "referral" | "manual" | "reward";
  points: number;
  description?: string;
  createdAt: string;
  updatedAt?: string;
}

// Loyalty Balance
export interface LoyaltyBalanceType {
  _id: string;
  admin: string;
  customer: string;
  totalPoints: number;
  transactions: PointTransactionType[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Reward
export interface RewardType {
  _id: string;
  name: string;
  description?: string;
  pointsRequired: number;
  status: "active" | "coming-soon";
}

// Loyalty Setting
export interface LoyaltySettingType {
  _id: string;
  admin: string;
  programActive: boolean;
  pointsPerReferral: number;
  minAppointmentsPerMonth: number;
  pointsForThreshold: number;
  rewards: RewardType[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Backend Response
export interface ILoyaltyResponse {
  loyaltyBalance: LoyaltyBalanceType;
  loyaltySetting: LoyaltySettingType;
}

export interface blogType {
  _id: string;
  admin: string;
  title?: string;
  shortDescription?: string;
  author?: string;
  estReadTime?: number;
  cover?: {
    url?: string;
    imageId?: string;
    fileName?: string;
  };
  content?: string;
  status: "Draft" | "Published";
  createdAt: Date;
  updatedAt: Date;
}

export type AppointmentEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  type: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
  status: "upcoming" | "on_the_way" | "in_progress" | "completed" | "cancelled";
};


export type DraftImgType = { url: string; imageId: string; fileName: string };

export type ActionStateType = actionStateOk | actionStateErr | null;
