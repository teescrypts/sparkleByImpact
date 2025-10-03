// models/AddOn.ts
import mongoose, { Schema, Document, Model, models } from "mongoose";

export interface IAddOn extends Document {
  name: string;
  category: string;
  description?: string;
  price: number;
  duration: number; // minutes
  admin: mongoose.Types.ObjectId;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AddOnSchema = new Schema<IAddOn>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: Number, required: true, min: 0 }, // duration in minutes
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent duplicate add-ons per admin (optional constraint)
AddOnSchema.index({ admin: 1, name: 1 }, { unique: true });

const AddOn: Model<IAddOn> =
  models.AddOn || mongoose.model<IAddOn>("AddOn", AddOnSchema);

export default AddOn;
