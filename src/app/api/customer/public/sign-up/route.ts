// app/api/customers/signup/route.ts
import { NextRequest } from "next/server";
import apiResponse from "@/app/lib/api-response";
import Customer from "@/app/models/customer";
import getAdmin from "@/app/utils/get-admin";
import { generateReferralCode } from "@/app/utils/generate-ref-code";
import LoyaltyBalance from "@/app/models/loyalty-balance";

export async function POST(req: NextRequest) {
  const admin = await getAdmin(req);
  if (!admin) throw new Error("Still setting up. Please try again later");

  try {
    const { fname, lname, email, phone, password, refCode } = await req.json();

    if (!fname || !lname || !email || !password) {
      return apiResponse("All required fields must be provided", null, 400);
    }

    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return apiResponse("Email already registered", null, 400);
    }

    let referredBy = null;
    if (refCode) {
      const referringCustomer = await Customer.findOne({ refCode });
      if (referringCustomer) {
        referredBy = referringCustomer._id;
      }
    }

    const customerRefCode = generateReferralCode(fname);

    const newCustomer = new Customer({
      fname,
      lname,
      email,
      phone,
      password,
      referredBy,
      admin,
      refCode: customerRefCode,
    });

    const customer = await newCustomer.save();

    if (customer) {
      const loyaltyBalance = new LoyaltyBalance({
        admin: customer.admin,
        customer: customer._id,
      });

      await loyaltyBalance.save();
    }
    const token = await newCustomer.generateAuthToken();

    return apiResponse("Customer registered successfully", { token }, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
