// models/CleaningService.ts
import mongoose, { Schema, Document, Model, models } from "mongoose";

export interface ICleaningService extends Document {
  name: string;
  description?: string;
  admin: mongoose.Types.ObjectId;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CleaningServiceSchema = new Schema<ICleaningService>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Optional: prevent duplicate service names for the same admin
CleaningServiceSchema.index({ admin: 1, name: 1 }, { unique: true });

const CleaningService: Model<ICleaningService> =
  models.CleaningService ||
  mongoose.model<ICleaningService>("CleaningService", CleaningServiceSchema);

export default CleaningService;
