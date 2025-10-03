import mongoose, { Schema, Document } from "mongoose";

export interface IPointTransaction {
  type: "earn" | "redeem";
  source:
    | "booking" // earned for completing bookings
    | "referral" // earned from referral
    | "manual" // admin credit/debit
    | "reward"; // redeemed for a reward
  points: number;
  description?: string; // e.g. "Redeemed for 20% Off Coupon"
}

export interface ILoyaltyBalance extends Document {
  admin: mongoose.Types.ObjectId;
  customer: mongoose.Types.ObjectId;
  totalPoints: number;
  transactions: IPointTransaction[];
}

const pointTransactionSchema = new Schema<IPointTransaction>(
  {
    type: { type: String, enum: ["earn", "redeem"], required: true },
    source: {
      type: String,
      enum: ["booking", "referral", "manual", "reward"],
      required: true,
    },
    points: { type: Number, required: true },
    description: { type: String },
  },
  { _id: false, timestamps: true }
);

const loyaltyBalanceSchema = new Schema<ILoyaltyBalance>(
  {
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    customer: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      unique: true,
    },
    totalPoints: { type: Number, required: true, default: 0 },
    transactions: { type: [pointTransactionSchema], default: [] },
  },
  { timestamps: true }
);

const LoyaltyBalance =
  mongoose.models.LoyaltyBalance ||
  mongoose.model<ILoyaltyBalance>("LoyaltyBalance", loyaltyBalanceSchema);

export default LoyaltyBalance;
