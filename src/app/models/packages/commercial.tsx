// models/CommercialPackage.ts
import mongoose, { Schema, Document, Model, models } from "mongoose";

export interface ICommercialPricingTier {
  size: string; // e.g., "small", "medium", "large"
  basePrice: number;
  baseTime: number;

  officePrice?: number;
  officeTime?: number;

  cubiclePrice?: number;
  cubicleTime?: number;

  bathroomPrice?: number;
  bathroomTime?: number;

  breakroomPrice?: number;
  breakroomTime?: number;
}

export interface ICommercialPackage extends Document {
  name: string;
  description?: string;
  category: "commercial";
  services: { _id: mongoose.Types.ObjectId; name: string }[];
  pricingTiers: ICommercialPricingTier[];
  admin: mongoose.Types.ObjectId;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CommercialPricingTierSchema = new Schema<ICommercialPricingTier>(
  {
    size: { type: String, required: true, trim: true },
    basePrice: { type: Number, required: true, min: 0 },
    baseTime: { type: Number, required: true, min: 0 },

    officePrice: { type: Number, default: 0, min: 0 },
    officeTime: { type: Number, default: 0, min: 0 },

    cubiclePrice: { type: Number, default: 0, min: 0 },
    cubicleTime: { type: Number, default: 0, min: 0 },

    bathroomPrice: { type: Number, default: 0, min: 0 },
    bathroomTime: { type: Number, default: 0, min: 0 },

    breakroomPrice: { type: Number, default: 0, min: 0 },
    breakroomTime: { type: Number, default: 0, min: 0 },
  },
  { _id: true }
);

const CommercialPackageSchema = new Schema<ICommercialPackage>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    category: { type: String },
    services: [
      {
        _id: { type: Schema.Types.ObjectId, auto: true },
        name: { type: String, required: true, trim: true },
      },
    ],
    pricingTiers: { type: [CommercialPricingTierSchema], required: true },
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent duplicate package names for the same admin
CommercialPackageSchema.index({ admin: 1, name: 1 }, { unique: true });

const CommercialPackage: Model<ICommercialPackage> =
  models.CommercialPackage ||
  mongoose.model<ICommercialPackage>(
    "CommercialPackage",
    CommercialPackageSchema
  );

export default CommercialPackage;
