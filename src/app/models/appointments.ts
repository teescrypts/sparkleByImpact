import mongoose, { Schema, Document, Model, models } from "mongoose";
import { ICustomer } from "./customer";

export interface IBookedTime {
  from: string; // e.g. "10:00"
  to: string; // e.g. "12:00"
}

export interface IPackageSnapshot {
  name: string;
  price: number;
  duration: number;
}

export interface IAddOnSnapshot {
  name: string;
  price: number;
  duration: number;
}

export interface IAddress {
  street: string;
  country: string;
  state: string;
  city: string;
  zipCode: string;
}

export interface IAppointment extends Document {
  customer: mongoose.Types.ObjectId | ICustomer;
  admin: mongoose.Types.ObjectId;

  serviceType: "residential" | "commercial";

  package: mongoose.Types.ObjectId; // reference
  packageSnapshot: IPackageSnapshot; // locked at booking

  addOns: mongoose.Types.ObjectId[]; // references
  addOnSnapshots: IAddOnSnapshot[]; // locked at booking

  date: string; // ISO date string (YYYY-MM-DD)
  bookedTime: IBookedTime;

  address: IAddress;

  note: string;

  datetime?: Date; // New computed field
  status: "upcoming" | "on_the_way" | "in_progress" | "completed" | "cancelled";
  reschedule: {
    isRescheduled: boolean;
    previousDates: [{ date: string; bookedTime: { from: string; to: string } }];
  };

  createdAt: Date;
  updatedAt: Date;
}

const bookedTimeSchema = new Schema<IBookedTime>(
  {
    from: { type: String, required: true, trim: true },
    to: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const packageSnapshotSchema = new Schema<IPackageSnapshot>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    duration: { type: Number, required: true }, // minutes
  },
  { _id: false }
);

const addOnSnapshotSchema = new Schema<IAddOnSnapshot>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    duration: { type: Number, required: true }, // minutes
  },
  { _id: false }
);

const addressSchema = new Schema<IAddress>(
  {
    street: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    zipCode: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const appointmentSchema = new Schema<IAppointment>(
  {
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    admin: { type: Schema.Types.ObjectId, ref: "Admin", required: true },

    serviceType: {
      type: String,
      enum: ["residential", "commercial"],
      required: true,
    },

    package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
    packageSnapshot: { type: packageSnapshotSchema, required: true },

    addOns: [{ type: Schema.Types.ObjectId, ref: "AddOn" }],
    addOnSnapshots: { type: [addOnSnapshotSchema], default: [] },

    date: { type: String, required: true }, // store as YYYY-MM-DD string
    bookedTime: { type: bookedTimeSchema, required: true },

    address: { type: addressSchema, required: true },

    note: { type: String },

    status: {
      type: String,
      enum: ["upcoming", "on_the_way", "in_progress", "completed", "cancelled"],
      default: "upcoming",
    },

    reschedule: {
      isRescheduled: { type: Boolean, required: true, default: false },
      previousDates: [
        {
          date: String,
          bookedTime: {
            from: { type: String },
            to: { type: String },
          },
        },
      ],
    },
    datetime: { type: Date, index: true },
  },
  { timestamps: true }
);

// ✅ Pre-save hook to generate datetime from date + bookedTime.from
appointmentSchema.pre("save", function (next) {
  const appointment = this as IAppointment;

  if (appointment.date && appointment.bookedTime?.from) {
    const isoString = `${appointment.date}T${appointment.bookedTime.from}:00`;
    appointment.datetime = new Date(isoString);
  }

  next();
});

const Appointment: Model<IAppointment> =
  models.Appointment ||
  mongoose.model<IAppointment>("Appointment", appointmentSchema);

export default Appointment;
