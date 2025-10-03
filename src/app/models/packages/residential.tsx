// models/ResidentialPackage.ts
import mongoose, { Schema, Document, Model, models } from "mongoose";

export interface IResidentialPricingTier {
  size: string; // e.g. "small", "medium", "large", "extra-large"
  basePrice: number;
  baseTime: number; // minutes

  bedroomPrice: number;
  bedroomTime: number;

  bathroomPrice: number;
  bathroomTime: number;
}

export interface IResidentialPackage extends Document {
  name: string;
  category: "residential";
  description?: string;
  services: { _id: mongoose.Types.ObjectId; name: string }[];
  pricingTiers: IResidentialPricingTier[];
  admin: mongoose.Types.ObjectId;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ResidentialPricingTierSchema = new Schema<IResidentialPricingTier>(
  {
    size: { type: String, required: true, trim: true },
    basePrice: { type: Number, required: true, min: 0 },
    baseTime: { type: Number, required: true, min: 0 },

    bedroomPrice: { type: Number, default: 0 },
    bedroomTime: { type: Number, default: 0 },

    bathroomPrice: { type: Number, default: 0 },
    bathroomTime: { type: Number, default: 0 },
  },
  { _id: true }
);

const ResidentialPackageSchema = new Schema<IResidentialPackage>(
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
    pricingTiers: { type: [ResidentialPricingTierSchema], required: true },
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

ResidentialPackageSchema.index({ admin: 1, name: 1 }, { unique: true });

const ResidentialPackage: Model<IResidentialPackage> =
  models.ResidentialPackage ||
  mongoose.model<IResidentialPackage>(
    "ResidentialPackage",
    ResidentialPackageSchema
  );

export default ResidentialPackage;
