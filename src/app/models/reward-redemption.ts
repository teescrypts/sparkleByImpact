import mongoose, { Schema, Document } from "mongoose";

export interface IRewardSnapshot {
  name: string;
  description?: string;
  pointsRequired: number;
  category: "service" | "discount" | "gift";
}

export interface IRewardRedemption extends Document {
  admin: mongoose.Types.ObjectId;
  customer: mongoose.Types.ObjectId;
  reward: mongoose.Types.ObjectId; // still keep reference
  rewardSnapshot: IRewardSnapshot; // snapshot of reward details
  pointsUsed: number;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
}

const rewardSnapshotSchema = new Schema<IRewardSnapshot>(
  {
    name: { type: String, required: true },
    description: { type: String },
    pointsRequired: { type: Number, required: true },
    category: {
      type: String,
      enum: ["service", "gift", "discount"],
      required: true,
    },
  },
  { _id: false }
);

const rewardRedemptionSchema = new Schema<IRewardRedemption>(
  {
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    reward: { type: Schema.Types.ObjectId, required: true }, // ref to reward ID in LoyaltySetting
    rewardSnapshot: { type: rewardSnapshotSchema, required: true }, // store frozen reward details
    pointsUsed: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const RewardRedemption =
  mongoose.models.RewardRedemption ||
  mongoose.model<IRewardRedemption>("RewardRedemption", rewardRedemptionSchema);

export default RewardRedemption;
