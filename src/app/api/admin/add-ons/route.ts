// app/api/admin/addons/route.ts
import { NextRequest, NextResponse } from "next/server";
import apiResponse from "@/app/lib/api-response";
import { authMiddleware } from "@/app/lib/_middleware";
import AddOn, { IAddOn } from "@/app/models/add-ons";
import { residentialAddOns, commercialAddOns } from "@/app/lib/seed-packages";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse; // Authenticated admin
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  if (!category || !["residential", "commercial"].includes(category)) {
    return apiResponse(
      "Invalid category. Must be 'residential' or 'commercial'",
      null,
      400
    );
  }

  try {
    let addOns = await AddOn.find({ admin: user._id, category });

    // Seed defaults if empty
    if (addOns.length === 0) {
      const seedData =
        category === "residential" ? residentialAddOns : commercialAddOns;

      addOns = await AddOn.insertMany(
        seedData.map((item) => ({
          ...item,
          category,
          admin: user._id as mongoose.Types.ObjectId,
        }))
      );
    }

    return apiResponse("success", { addOns }, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

/**
 * POST - Create new AddOn
 * body: { name, category: "residential" | "commercial", description?, price, duration }
 */
export async function POST(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const body = await req.json();

    const {
      name,
      category,
      description = "",
      price,
      duration,
    } = body as {
      name?: string;
      category?: string;
      description?: string;
      price?: number;
      duration?: number;
    };

    // Basic validation
    if (!name || !category || price === undefined || duration === undefined) {
      return apiResponse("Missing required fields", null, 400);
    }
    if (!["residential", "commercial"].includes(category)) {
      return apiResponse(
        "Invalid category; must be 'residential' or 'commercial'",
        null,
        400
      );
    }
    if (typeof price !== "number" || price < 0) {
      return apiResponse("Invalid price", null, 400);
    }
    if (typeof duration !== "number" || duration < 0) {
      return apiResponse("Invalid duration", null, 400);
    }

    // Cast admin id to ObjectId for typing safety
    const adminId = user._id as unknown as mongoose.Types.ObjectId;

    await AddOn.create({
      name: name.trim(),
      category,
      description: description?.trim() ?? "",
      price,
      duration,
      admin: adminId,
    } as Partial<IAddOn>);

    return apiResponse("Add-on created successfully", null, 201);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

/**
 * PUT - Update an add-on (partial allowed)
 * body: { id, name?, category?, description?, price?, duration?, active? }
 * NOTE: id must belong to authenticated admin
 */
export async function PUT(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const body = await req.json();

    const { id, name, category, description, price, duration, active } =
      body as {
        id?: string;
        name?: string;
        category?: string;
        description?: string;
        price?: number;
        duration?: number;
        active?: boolean;
      };

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return apiResponse("Valid add-on id is required", null, 400);
    }

    const update: Partial<Record<string, unknown>> = {};

    if (name !== undefined) {
      if (!String(name).trim())
        return apiResponse("Name cannot be empty", null, 400);
      update.name = String(name).trim();
    }
    if (category !== undefined) {
      if (!["residential", "commercial"].includes(category)) {
        return apiResponse(
          "Invalid category; must be 'residential' or 'commercial'",
          null,
          400
        );
      }
      update.category = category;
    }
    if (description !== undefined)
      update.description = String(description).trim();
    if (price !== undefined) {
      if (typeof price !== "number" || price < 0)
        return apiResponse("Invalid price", null, 400);
      update.price = price;
    }
    if (duration !== undefined) {
      if (typeof duration !== "number" || duration < 0)
        return apiResponse("Invalid duration", null, 400);
      update.duration = duration;
    }
    if (active !== undefined) {
      if (typeof active !== "boolean")
        return apiResponse("Active must be boolean", null, 400);
      update.active = active;
    }

    if (Object.keys(update).length === 0) {
      return apiResponse("No fields provided to update", null, 400);
    }

    const adminId = user._id as unknown as mongoose.Types.ObjectId;

    const updated = await AddOn.findOneAndUpdate(
      { _id: id, admin: adminId },
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return apiResponse(
        "Add-on not found or you don't have permission",
        null,
        404
      );
    }

    return apiResponse("Add-on updated successfully", null, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}

/**
 * PATCH - Update only the active status
 * body: { id, active }
 */
export async function PATCH(req: NextRequest) {
  const authResponse = await authMiddleware(req);
  if (authResponse instanceof NextResponse) return authResponse;

  const user = authResponse;
  if (!user) return apiResponse("Unauthorized", null, 401);

  try {
    const body = await req.json();
    const { id, active } = body as { id?: string; active?: boolean };

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return apiResponse("Valid add-on id is required", null, 400);
    }
    if (typeof active !== "boolean") {
      return apiResponse("Active must be boolean", null, 400);
    }

    const adminId = user._id as unknown as mongoose.Types.ObjectId;

    const updated = await AddOn.findOneAndUpdate(
      { _id: id, admin: adminId },
      { $set: { active } },
      { new: true }
    );

    if (!updated) {
      return apiResponse(
        "Add-on not found or you don't have permission",
        null,
        404
      );
    }

    return apiResponse("Add-on status updated successfully", updated, 200);
  } catch (e) {
    return apiResponse(
      e instanceof Error ? e.message : "An unknown error occurred",
      null,
      500
    );
  }
}


