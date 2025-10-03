import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import Appointment from "@/app/models/appointments";
import Customer, { ICustomer } from "@/app/models/customer";
import LoyaltyBalance from "@/app/models/loyalty-balance";
import LoyaltySetting from "@/app/models/loyalty-settings";
import { getCompletedAppointmentsForCurrentMonth } from "@/app/utils/completed-apt-per-month";
import { NextRequest, NextResponse } from "next/server";

const VALID_STATUSES = [
  "upcoming",
  "on_the_way",
  "in_progress",
  "completed",
  "cancelled",
];

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResponse = await authMiddleware(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const admin = authResponse;
    if (!admin)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const _id = (await params).id;

    const a = await Appointment.findById(_id)
      .populate("customer", "name phone email fname lname")
      .lean();

    if (!a) return apiResponse("Invalid request", null, 400);

    const totalPrice =
      a.packageSnapshot.price +
      (a.addOnSnapshots?.reduce((sum, addon) => sum + addon.price, 0) || 0);

    const totalDuration =
      a.packageSnapshot.duration +
      (a.addOnSnapshots?.reduce((sum, addon) => sum + addon.duration, 0) || 0);

    const customer =
      typeof a.customer === "object" && "_id" in a.customer
        ? (a.customer as ICustomer)
        : null;

    const mapped = {
      id: a._id,
      serviceType: a.serviceType,
      date: a.date,
      time: a.bookedTime.from,
      packageName: a.packageSnapshot.name,
      addOns: a.addOnSnapshots.map((addOn) => addOn.name),
      status: a.status,
      address: a.address,
      estimatedDuration: `${Math.round(totalDuration / 60)} hrs`,
      durationInMinutes: totalDuration,
      price: totalPrice,
      note: a.note,
      cleaner: null, // not implemented yet
      customer: customer
        ? {
            name: `${customer.fname} ${customer.lname}`,
            email: customer.email,
            phone: customer.phone,
          }
        : null,
    };

    return apiResponse("success", { appointment: mapped }, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

const qualifyForBookingPoint = async (
  customerId: string,
  minAppointmentsPerMonth: number
) => {
  const totalAptForMonth = await getCompletedAppointmentsForCurrentMonth(
    customerId
  );

  return totalAptForMonth / minAppointmentsPerMonth === 1;
};

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // const session = await mongoose.startSession();
  // session.startTransaction();

  try {
    const authResponse = await authMiddleware(req);
    if (authResponse instanceof NextResponse) return authResponse;

    const admin = authResponse;
    if (!admin)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const _id = (await params).id;
    const { status } = await req.json();

    if (!VALID_STATUSES.includes(status)) {
      return apiResponse("Invalid Operation", null, 400);
    }

    // 1. Find appointment
    const appointment = await Appointment.findById(_id);
    // .session(session)\

    if (!appointment) {
      return apiResponse("Appointment not found", null, 404);
    }

    appointment.status = status;
    await appointment.save();

    // 2. If completed → handle loyalty
    if (status === "completed") {
      const loyaltySettings = await LoyaltySetting.findOne({
        admin: admin._id,
        programActive: true,
      });

      if (loyaltySettings) {
        const customer = await Customer.findById(appointment.customer).select(
          "hasCompletedFirstAppointment fname lname referredBy"
        );

        if (customer) {
          // --- First Appointment Referral --- //
          if (!customer.hasCompletedFirstAppointment) {
            customer.hasCompletedFirstAppointment = true;

            if (customer.referredBy) {
              const referrerBalance = await LoyaltyBalance.findOne({
                customer: customer.referredBy,
              });

              if (referrerBalance) {
                const points = loyaltySettings.pointsPerReferral;
                referrerBalance.transactions.push({
                  type: "earn",
                  source: "referral",
                  points,
                  description: `You earned ${points} points from referring ${customer.fname} ${customer.lname}`,
                });
                referrerBalance.totalPoints += points;
                await referrerBalance.save();
              }
            }

            await customer.save();
            //      await customer.save({ session });
          }

          // --- Monthly Booking Reward ---
          const qualifies = await qualifyForBookingPoint(
            customer._id as string,
            loyaltySettings.minAppointmentsPerMonth
          );

          if (qualifies) {
            const customerLoyaltyBalance = await LoyaltyBalance.findOne({
              customer: customer._id,
            });

            if (customerLoyaltyBalance) {
              const points = loyaltySettings.pointsForThreshold;
              customerLoyaltyBalance.transactions.push({
                type: "earn",
                source: "booking",
                points,
                description: `You earned ${points} points for booking ${loyaltySettings.minAppointmentsPerMonth} times in a month`,
              });
              customerLoyaltyBalance.totalPoints += points;
              await customerLoyaltyBalance.save();
            }
          }
        }
      }
    }

    // await session.commitTransaction();
    // session.endSession();

    return apiResponse(`Appointment marked ${status}`, null, 200);
  } catch (e) {
    // await session.abortTransaction();
    // session.endSession();

    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}
