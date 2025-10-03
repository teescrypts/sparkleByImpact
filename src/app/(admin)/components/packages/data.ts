export interface CleaningService {
  id: string;
  name: string;
}

export interface AddOn {
  id: string;
  name: string;
  category: "residential" | "commercial";
  price: number;
  duration: number; // in minutes
  description?: string;
}

export interface PricingTier {
  size: string; // small, medium, large, xlarge
  basePrice: number;
  baseTime: number;
  bedroomPrice: number;
  bedroomTime: number;
  bathroomPrice: number;
  bathroomTime: number;
}

export interface CleaningPackage {
  id: string;
  name: string;
  category: "residential" | "commercial";
  services: CleaningService[];
  pricingTiers: PricingTier[];
  description?: string;
}

export const mockRewards: Reward[] = [
  {
    id: "1",
    name: "Free Deep Clean",
    description:
      "Get a complete deep cleaning service for your home absolutely free",
    pointsRequired: 500,
    status: "active",
  },
  {
    id: "2",
    name: "20% Off Next Service",
    description: "Save 20% on your next cleaning service booking",
    pointsRequired: 200,
    status: "active",
  },
  {
    id: "3",
    name: "$50 Amazon Gift Card",
    description: "Receive a $50 Amazon gift card to shop for anything you need",
    pointsRequired: 300,
    status: "active",
  },
  {
    id: "4",
    name: "Coffee Shop Voucher",
    description:
      "Enjoy a free coffee and pastry at your favorite local coffee shop",
    pointsRequired: 150,
    status: "coming-soon",
  },
  {
    id: "5",
    name: "Premium Car Wash",
    description: "Get your car professionally washed and detailed",
    pointsRequired: 400,
    status: "coming-soon",
  },
];

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsRequired: number;
  status: "active" | "coming-soon";
}

export interface LoyaltyRules {
  referralPoints: number;
  bookingsForPoints: number;
  pointsPerBooking: number;
  programActive: boolean;
}

export const mockLoyaltyRules: LoyaltyRules = {
  referralPoints: 100,
  bookingsForPoints: 3,
  pointsPerBooking: 50,
  programActive: true,
};

export const mockServices: CleaningService[] = [
  { id: "1", name: "Dusting all surfaces, shelves, and blinds" },
  { id: "2", name: "Vacuuming carpets/rugs & mopping floors" },
  { id: "3", name: "Wiping counters & tabletops" },
  {
    id: "4",
    name: "Cleaning kitchen sink, stovetop, and exterior of appliances",
  },
  { id: "5", name: "Bathroom cleaning: toilet, sink, mirror, shower/tub" },
  { id: "6", name: "Emptying trash bins" },
  { id: "7", name: "Deep cleaning of appliances" },
  { id: "8", name: "Window cleaning (interior)" },
  { id: "9", name: "Carpet deep cleaning" },
  { id: "10", name: "Disinfection services" },
  { id: "11", name: "Floor waxing and polishing" },
  { id: "12", name: "Upholstery cleaning" },
];

export const mockPackages: CleaningPackage[] = [
  {
    id: "1",
    name: "Standard Residential Cleaning",
    category: "residential",
    description: "Perfect for regular home maintenance",
    services: [
      mockServices[0], // Dusting
      mockServices[1], // Vacuuming/mopping
      mockServices[2], // Wiping counters
      mockServices[3], // Kitchen cleaning
      mockServices[4], // Bathroom cleaning
      mockServices[5], // Emptying trash
    ],
    pricingTiers: [
      {
        size: "small",
        basePrice: 80,
        baseTime: 120,
        bedroomPrice: 10,
        bedroomTime: 20,
        bathroomPrice: 15,
        bathroomTime: 30,
      },
      {
        size: "medium",
        basePrice: 120,
        baseTime: 180,
        bedroomPrice: 15,
        bedroomTime: 25,
        bathroomPrice: 20,
        bathroomTime: 45,
      },
      {
        size: "large",
        basePrice: 180,
        baseTime: 240,
        bedroomPrice: 20,
        bedroomTime: 30,
        bathroomPrice: 25,
        bathroomTime: 60,
      },
    ],
  },
  {
    id: "2",
    name: "Deep Residential Cleaning",
    category: "residential",
    description: "Comprehensive deep cleaning for special occasions",
    services: [
      mockServices[0], // Dusting
      mockServices[1], // Vacuuming/mopping
      mockServices[2], // Wiping counters
      mockServices[3], // Kitchen cleaning
      mockServices[4], // Bathroom cleaning
      mockServices[5], // Emptying trash
      mockServices[6], // Deep cleaning appliances
      mockServices[7], // Window cleaning
      mockServices[8], // Carpet deep cleaning
    ],
    pricingTiers: [
      {
        size: "small",
        basePrice: 150,
        baseTime: 240,
        bedroomPrice: 15,
        bedroomTime: 25,
        bathroomPrice: 25,
        bathroomTime: 45,
      },
      {
        size: "medium",
        basePrice: 220,
        baseTime: 300,
        bedroomPrice: 20,
        bedroomTime: 30,
        bathroomPrice: 30,
        bathroomTime: 60,
      },
      {
        size: "large",
        basePrice: 320,
        baseTime: 420,
        bedroomPrice: 25,
        bedroomTime: 35,
        bathroomPrice: 35,
        bathroomTime: 75,
      },
    ],
  },
  {
    id: "3",
    name: "Standard Office Cleaning",
    category: "commercial",
    description: "Regular office maintenance cleaning",
    services: [
      mockServices[0], // Dusting
      mockServices[1], // Vacuuming/mopping
      mockServices[2], // Wiping counters
      mockServices[5], // Emptying trash
      mockServices[9], // Disinfection
    ],
    pricingTiers: [
      {
        size: "small",
        basePrice: 100,
        baseTime: 90,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 20,
        bathroomTime: 30,
      },
      {
        size: "medium",
        basePrice: 180,
        baseTime: 150,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 25,
        bathroomTime: 40,
      },
      {
        size: "large",
        basePrice: 300,
        baseTime: 240,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 30,
        bathroomTime: 50,
      },
    ],
  },
  {
    id: "4",
    name: "Premium Commercial Cleaning",
    category: "commercial",
    description: "Comprehensive commercial cleaning with premium services",
    services: [
      mockServices[0], // Dusting
      mockServices[1], // Vacuuming/mopping
      mockServices[2], // Wiping counters
      mockServices[5], // Emptying trash
      mockServices[7], // Window cleaning
      mockServices[9], // Disinfection
      mockServices[10], // Floor waxing
      mockServices[11], // Upholstery cleaning
    ],
    pricingTiers: [
      {
        size: "small",
        basePrice: 180,
        baseTime: 150,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 30,
        bathroomTime: 45,
      },
      {
        size: "medium",
        basePrice: 320,
        baseTime: 240,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 35,
        bathroomTime: 60,
      },
      {
        size: "large",
        basePrice: 500,
        baseTime: 360,
        bedroomPrice: 0,
        bedroomTime: 0,
        bathroomPrice: 40,
        bathroomTime: 75,
      },
    ],
  },
];

export const mockAddOns: AddOn[] = [
  // Residential Add-ons
  {
    id: "1",
    name: "Inside Oven Cleaning",
    category: "residential",
    price: 35,
    duration: 45,
    description: "Deep cleaning of oven interior, racks, and door",
  },
  {
    id: "2",
    name: "Inside Refrigerator Cleaning",
    category: "residential",
    price: 25,
    duration: 30,
    description: "Complete cleaning of refrigerator interior and shelves",
  },
  {
    id: "3",
    name: "Cabinet Interior Cleaning",
    category: "residential",
    price: 40,
    duration: 60,
    description: "Deep cleaning inside kitchen and bathroom cabinets",
  },
  {
    id: "4",
    name: "Garage Cleaning",
    category: "residential",
    price: 80,
    duration: 120,
    description: "Sweep, organize, and clean garage space",
  },
  {
    id: "5",
    name: "Basement Cleaning",
    category: "residential",
    price: 75,
    duration: 90,
    description: "Complete basement cleaning and organization",
  },
  // Commercial Add-ons
  {
    id: "6",
    name: "Conference Room Deep Clean",
    category: "commercial",
    price: 60,
    duration: 90,
    description:
      "Thorough cleaning of conference room including AV equipment dusting",
  },
  {
    id: "7",
    name: "Kitchen/Break Room Deep Clean",
    category: "commercial",
    price: 85,
    duration: 120,
    description: "Complete kitchen appliance cleaning and sanitization",
  },
  {
    id: "8",
    name: "Server Room Cleaning",
    category: "commercial",
    price: 150,
    duration: 180,
    description: "Specialized cleaning for server rooms and IT equipment areas",
  },
  {
    id: "9",
    name: "Reception Area Premium Clean",
    category: "commercial",
    price: 45,
    duration: 60,
    description: "Enhanced cleaning for high-traffic reception areas",
  },
  {
    id: "10",
    name: "Warehouse Floor Scrubbing",
    category: "commercial",
    price: 200,
    duration: 240,
    description: "Industrial floor scrubbing and deep cleaning",
  },
];
