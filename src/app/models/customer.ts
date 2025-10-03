// app/models/customer.ts
import mongoose, { Schema, Document, Model, models, model } from "mongoose";
import validator from "validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export interface ICustomer extends Document {
  fname: string;
  lname: string;
  email: string;
  phone?: string;
  password: string;
  tokens: { token: string }[];
  admin: mongoose.Types.ObjectId; // reference to the admin that owns this customer
  referredBy?: mongoose.Types.ObjectId; // the customer who referred them
  hasCompletedFirstAppointment: boolean; // check if first appointment is done
  refCode: string;
  generateAuthToken(): Promise<string>;
  verifyCredentials(password: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICustomerModel extends Model<ICustomer> {
  findByCredentials(email: string, password: string): Promise<ICustomer>;
}

const CustomerSchema = new Schema<ICustomer>(
  {
    fname: { type: String, required: true, trim: true },
    lname: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate(value: string) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email address");
        }
      },
    },
    phone: {
      type: String,
      trim: true,
      validate(value: string) {
        if (value && !validator.isMobilePhone(value, "any")) {
          throw new Error("Invalid phone number");
        }
      },
    },
    password: {
      type: String,
      required: true,
      minlength: 7,
      trim: true,
      validate(value: string) {
        if (value.toLowerCase().includes("password")) {
          throw new Error('Password cannot contain "password"');
        }
      },
    },
    refCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      default: null,
    },
    hasCompletedFirstAppointment: { type: Boolean, default: false },
    tokens: [{ token: { type: String, required: true } }],
  },
  { timestamps: true }
);

// Remove sensitive fields from response
CustomerSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.tokens;
  return user;
};

// Generate JWT Token
CustomerSchema.methods.generateAuthToken = async function () {
  const token = jwt.sign(
    { _id: this._id.toString(), role: this.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  this.tokens.push({ token });
  await this.save();
  return token;
};

// Find user by email and password
CustomerSchema.statics.findByCredentials = async function (
  email: string,
  password: string
): Promise<ICustomer> {
  const user = await this.findOne({ email });
  if (!user) throw new Error("Invalid login credentials.");

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new Error("Invalid login credentials.");

  return user;
};

// Verify password
CustomerSchema.methods.verifyCredentials = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

// Hash password before saving
CustomerSchema.pre("save", async function (next) {
  if (this.isNew && !this.refCode) {
    this.refCode = `REF-${Math.random()
      .toString(36)
      .substring(2, 10)
      .toUpperCase()}`;
  }

  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 8);
  }

  next();
});

const Customer =
  (models.Customer as ICustomerModel) ||
  model<ICustomer, ICustomerModel>("Customer", CustomerSchema);

export default Customer;
