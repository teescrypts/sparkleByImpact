import { mapOpeningHoursToSchedule } from "@/app/(admin)/utils/map-opening-hours";
import { authMiddleware } from "@/app/lib/_middleware";
import apiResponse from "@/app/lib/api-response";
import OpeningHour, { IOpeningHour } from "@/app/models/openings";
import ServiceContent from "@/app/models/service-content";
import { NextRequest, NextResponse } from "next/server";

type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export async function GET(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    let [openingHour, serviceContent] = await Promise.all([
      OpeningHour.findOne({ admin: user._id }),
      ServiceContent.findOne({ admin: user._id }),
    ]);

    // Create defaults if missing
    if (!openingHour) {
      openingHour = await OpeningHour.create({
        admin: user._id,
        monday: [{ from: "08:00", to: "18:00" }],
        tuesday: [{ from: "08:00", to: "18:00" }],
        wednesday: [{ from: "08:00", to: "18:00" }],
        thursday: [{ from: "08:00", to: "18:00" }],
        friday: [{ from: "08:00", to: "18:00" }],
        saturday: [{ from: "09:00", to: "14:00" }],
        sunday: [],
        availability: "available",
      });
    }

    if (!serviceContent) {
      serviceContent = await ServiceContent.create({
        admin: user._id,
        description:
          "Our cleaning services cover the greater metropolitan area with flexible scheduling and professional staff. We currently serve residential and commercial properties within a 25-mile radius of our main office.",
        coverageItems: [
          { name: "Downtown and city center areas" },
          { name: "Suburban residential neighborhoods" },
          { name: "Commercial districts and office buildings" },
          { name: "Industrial complexes and warehouses" },
        ],
        disclaimer:
          "Service availability may vary by location. Contact us for specific area coverage confirmation.",
      });
    }

    return apiResponse(
      "success",
      {
        openingHour: mapOpeningHoursToSchedule(openingHour),
        available: openingHour.availability === "available",
        serviceContent,
      },
      200
    );
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

export async function PATCH(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse; // Retrieve user ID
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { availability } = await req.json();
    await OpeningHour.findOneAndUpdate({ admin: user._id }, { availability });

    return apiResponse(`Availability set to ${availability}`, null, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      400
    );
  }
}

export async function DELETE(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse; // Retrieve user ID
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { day, timeSlotId }: { day: DayKey; timeSlotId: string } =
      await req.json();
    // Run atomic update with $pull
    const result = await OpeningHour.updateOne(
      { admin: user._id },
      { $pull: { [day]: { _id: timeSlotId } } }
    );

    if (result.modifiedCount === 0) {
      return apiResponse("Time slot not found", null, 404);
    }

    return apiResponse("Time slot deleted successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

type DayKeys = keyof Pick<
  IOpeningHour,
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday"
>;

export async function POST(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { day, from, to } = await req.json();

    if (!to || !from) {
      return apiResponse(
        "Please include both 'from' and 'to' times",
        null,
        400
      );
    }

    const validDays: DayKeys[] = [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ];

    if (!validDays.includes(day as DayKeys)) {
      return apiResponse("Invalid day specified", null, 400);
    }

    // Validate time order
    if (from >= to) {
      return apiResponse("'To' time must be later than 'From' time", null, 400);
    }

    // Get or create opening hours document
    let extOpeningHour = await OpeningHour.findOne({ admin: user._id });
    if (!extOpeningHour) {
      extOpeningHour = new OpeningHour({ admin: user._id });
    }

    const dayKey = day as DayKeys;
    const existingSlots = extOpeningHour[dayKey] || [];

    // Check for overlapping
    const isOverlapping = existingSlots.some((slot) => {
      return (
        from < slot.to && to > slot.from // overlap logic
      );
    });

    if (isOverlapping) {
      return apiResponse(
        "This time slot overlaps with an existing one",
        null,
        400
      );
    }

    // Add the new time slot
    extOpeningHour[dayKey].push({
      from,
      to,
    });

    await extOpeningHour.save();

    return apiResponse("Opening hour updated successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      400
    );
  }
}
