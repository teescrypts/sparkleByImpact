import mongoose, { Schema, Document, Model, models } from "mongoose";

// Subdocument for coverage item
export interface ICoverageItem {
  _id?: mongoose.Types.ObjectId;
  name: string;
}

export interface IServiceContent extends Document {
  description: string;
  coverageItems: ICoverageItem[];
  disclaimer?: string;
  admin: mongoose.Types.ObjectId; // who owns this content
}

const coverageItemSchema = new Schema<ICoverageItem>(
  {
    name: { type: String, required: true, trim: true },
  },
  { _id: true } // ensure each item gets an _id
);

const serviceContentSchema = new Schema<IServiceContent>(
  {
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    coverageItems: {
      type: [coverageItemSchema], // array of subdocs instead of strings
      default: [],
    },
    disclaimer: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

const ServiceContent: Model<IServiceContent> =
  models.ServiceContent ||
  mongoose.model<IServiceContent>("ServiceContent", serviceContentSchema);

export default ServiceContent;
