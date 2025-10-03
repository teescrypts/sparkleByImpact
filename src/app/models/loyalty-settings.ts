// app/models/LoyaltySetting.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IReward {
  _id?: string;
  name: string;
  description?: string;
  pointsRequired: number;
  status: "active" | "coming-soon";
  category: "service" | "discount" | "gift";
}

export interface ILoyaltySetting extends Document {
  admin: mongoose.Types.ObjectId; // Link to Admin/User
  programActive: boolean;
  pointsPerReferral: number;

  // --- New booking threshold reward system ---
  minAppointmentsPerMonth: number; // least number of appointments required
  pointsForThreshold: number; // points earned when threshold is met

  rewards: IReward[];
  createdAt: Date;
  updatedAt: Date;
}

const RewardSchema = new Schema<IReward>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    pointsRequired: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["active", "coming-soon"],
      default: "coming-soon",
    },
    category: {
      type: String,
      enum: ["service", "gift", "discount"],
    },
  },
  { _id: true }
);

const LoyaltySettingSchema = new Schema<ILoyaltySetting>(
  {
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    programActive: { type: Boolean, default: false },

    pointsPerReferral: { type: Number, default: 0, min: 0 },

    // --- New monthly booking rule fields ---
    minAppointmentsPerMonth: { type: Number, default: 0, min: 0 },
    pointsForThreshold: { type: Number, default: 0, min: 0 },

    rewards: { type: [RewardSchema], default: [] },
  },
  { timestamps: true }
);

const LoyaltySetting =
  mongoose.models.LoyaltySetting ||
  mongoose.model<ILoyaltySetting>("LoyaltySetting", LoyaltySettingSchema);

export default LoyaltySetting;
