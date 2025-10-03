"use server";

import { cookies } from "next/headers";
import apiRequest from "./lib/api-request";
import {
  ActionStateType,
  AddonReqType,
  AddonType,
  BlogType,
  CommercialEdit,
  CommercialPricingTierType,
  CustomerDataReq,
  PackageResponse,
  ResidentialEdit,
  ResidentialPricingTierType,
} from "./types";
import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { ServiceTypeWithTempId } from "./(admin)/components/packages/edit-residential";
import { experimental_taintUniqueValue } from "react";
import { BookingData } from "./(customers)/demo/components/booking-wizard";

// *********************************** ADMIN *********************************** //

const ONE_WEEK_IN_SECONDS = 60 * 60 * 24 * 7;

export async function demoLogin(
  prevState: ActionStateType,
  formData: FormData
) {
  const email = formData.get("email") as string;

  try {
    const response = await apiRequest<
      {
        message: string;
        data: { token: string };
      },
      { email: string }
    >("admin/sign-up", {
      method: "POST",
      data: { email },
    });

    if (response.message === "success") {
      const cookieStore = cookies();
      (await cookieStore).set({
        name: "admin-token",
        value: response.data.token,
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: ONE_WEEK_IN_SECONDS,
      });
    } else {
      throw new Error(response.message);
    }
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }

  redirect("/admin/appointments");
  return { message: "Success" };
}

export async function adminAuth() {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  if (token) {
    try {
      const response = await apiRequest<{
        message: string;
        data: {
          user: {
            _id: string;
            fname: string;
            lname: string;
            email: string;
          };
        } | null;
      }>("admin/authentication", { token });

      if (response.data) {
        const user = response.data.user;

        return {
          ok: true,
          user,
        };
      }
    } catch (e) {
      if (e instanceof Error) {
        return { error: e.message };
      } else {
        return { error: "An unknown error occurred" };
      }
    }
  }
}

// *********************************** ADMIN *********************************** //

export async function updateAvailability(
  availability: "available" | "unavailable"
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = { availability };

  try {
    const response = await apiRequest<
      { message: string },
      { availability: string }
    >("admin/openings", {
      method: "PATCH",
      data,
      token,
    });

    revalidateTag("fetchAdminOpenings");
    return { ok: true, message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function deleteTimeSlot(day: string, timeSlotId: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    day,
    timeSlotId,
  };

  try {
    const response = await apiRequest<
      { message: string },
      { day: string; timeSlotId: string }
    >("admin/openings", {
      method: "DELETE",
      data,
      token,
    });

    revalidateTag("fetchAdminOpenings");
    return { ok: true, message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function addHour(prev: ActionStateType, formData: FormData) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const to = formData.get("to") as string;
  const from = formData.get("from") as string;

  if (!to || !from) return { error: "Ensure start and end time are selected" };

  const data = {
    day: formData.get("day") as string,
    from,
    to,
  };

  try {
    const response = await apiRequest<
      { message: string },
      { day: string; to: string; from: string }
    >("admin/openings", {
      method: "POST",
      data,
      token,
    });

    revalidateTag("fetchAdminOpenings");
    return { ok: true, message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function editServiceAra(
  coverageItems: { name: string; _id?: string }[],
  prev: ActionStateType,
  formData: FormData
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    description: formData.get("description") as string,
    coverageItems,
    disclaimer: formData.get("disclaimer") as string,
  };

  try {
    const response = await apiRequest<
      { message: string },
      {
        description: string;
        coverageItems: { name: string; _id?: string }[];
        disclaimer: string;
      }
    >("admin/service-area", {
      method: "PATCH",
      data,
      token,
    });

    revalidateTag("fetchAdminOpenings");
    return { ok: true, message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function editResidntialPkg(
  services: ServiceTypeWithTempId[],
  pricingTiers: ResidentialPricingTierType[],
  prev: ActionStateType,
  formData: FormData
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const active = formData.get("active") === "true" ? true : false;

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    category: "residential",
    services,
    pricingTiers,
    active,
  };

  const id = formData.get("id") as string;

  try {
    const response = await apiRequest<{ message: string }, ResidentialEdit>(
      `admin/packages/residential/${id}`,
      {
        method: "PATCH",
        data,
        token,
      }
    );

    revalidateTag("fetchAdminPackages");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function updateReidentialActive(id: string, active: boolean) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }, { active: boolean }>(
      `admin/packages/residential/${id}/active`,
      {
        method: "PATCH",
        data: { active },
        token,
      }
    );

    revalidateTag("fetchAdminPackages");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function editCommrcialPkg(
  services: ServiceTypeWithTempId[],
  pricingTiers: CommercialPricingTierType[],
  prev: ActionStateType,
  formData: FormData
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const active = formData.get("active") === "true" ? true : false;

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    category: "commercial",
    services,
    pricingTiers,
    active,
  };

  const id = formData.get("id") as string;

  try {
    const response = await apiRequest<{ message: string }, CommercialEdit>(
      `admin/packages/commercial/${id}`,
      {
        method: "PATCH",
        data,
        token,
      }
    );

    revalidateTag("fetchAdminPackages");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function updateCommercialActive(id: string, active: boolean) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }, { active: boolean }>(
      `admin/packages/commercial/${id}/active`,
      {
        method: "PATCH",
        data: { active },
        token,
      }
    );

    revalidateTag("fetchAdminPackages");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function AddAddOn(prev: ActionStateType, formData: FormData) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    name: formData.get("name") as string,
    price: Number(formData.get("price")) as number,
    duration: Number(formData.get("duration")) as number,
    description: formData.get("description") as string,
    category: formData.get("category") as string,
  };

  try {
    const response = await apiRequest<{ message: string }, AddonReqType>(
      "admin/add-ons",
      {
        method: "POST",
        data,
        token,
      }
    );

    revalidateTag("fetchAdminAddons");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function EditAddOnAction(
  prev: ActionStateType,
  formData: FormData
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    name: formData.get("name") as string,
    price: Number(formData.get("price")) as number,
    duration: Number(formData.get("duration")) as number,
    description: formData.get("description") as string,
    id: formData.get("id") as string,
    category: formData.get("category") as string,
  };

  try {
    const response = await apiRequest<{ message: string }, AddonReqType>(
      "admin/add-ons",
      {
        method: "PUT",
        data,
        token,
      }
    );

    revalidateTag("fetchAdminAddons");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function deleteAddOn(id: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }>(
      `admin/add-ons/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    revalidateTag("fetchAdminAddons");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function AddOnActiveUpdate(id: string, active: boolean) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { id: string; active: boolean }
    >(`admin/add-ons`, {
      method: "PATCH",
      data: { active, id },
      token,
    });

    revalidateTag("fetchAdminAddons");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function UpdateLoyaltySetting(
  prev: ActionStateType,
  formData: FormData
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    programActive: formData.get("programActive") === "on" ? true : false,
    pointsPerReferral: formData.get("pointsPerReferral") as string,
    minAppointmentsPerMonth: formData.get("minAppointmentsPerMonth") as string,
    pointsForThreshold: formData.get("pointsForThreshold") as string,
  };

  try {
    const response = await apiRequest<
      { message: string },
      {
        programActive: boolean;
        pointsPerReferral: string;
        minAppointmentsPerMonth: string;
        pointsForThreshold: string;
      }
    >(`admin/loyalty`, {
      method: "POST",
      data,
      token,
    });

    revalidateTag("fetchAdminSettings");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function AddReward(prev: ActionStateType, formData: FormData) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    pointsRequired: Number(formData.get("pointsRequired")) as number,
    status: formData.get("status") as "active" | "coming-soon",
    category: formData.get("category") as "service" | "discount" | "gift",
  };

  try {
    const response = await apiRequest<
      { message: string },
      {
        name: string;
        description?: string;
        pointsRequired: number;
        status: "active" | "coming-soon";
      }
    >(`admin/loyalty/reward`, {
      method: "POST",
      data,
      token,
    });

    revalidateTag("fetchAdminSettings");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function EditReward(prev: ActionStateType, formData: FormData) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    pointsRequired: Number(formData.get("pointsRequired")) as number,
    status: formData.get("status") as "active" | "coming-soon",
    category: formData.get("category") as "service" | "discount" | "gift",
  };

  const id = formData.get("id") as string;

  try {
    const response = await apiRequest<
      { message: string },
      {
        name: string;
        description?: string;
        pointsRequired: number;
        status: "active" | "coming-soon";
      }
    >(`admin/loyalty/reward/${id}`, {
      method: "PATCH",
      data,
      token,
    });

    revalidateTag("fetchAdminSettings");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function DeleteReward(id: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }>(
      `admin/loyalty/reward/${id}`,
      {
        method: "DELETE",
        token,
      }
    );

    revalidateTag("fetchAdminSettings");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function deleteBlog(id: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }>(`admin/blog/${id}`, {
      method: "DELETE",
      token,
    });

    revalidateTag("fetchAdminBlogs");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function uploadImage(formData: FormData) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { formData: FormData }
    >("admin/image", {
      method: "POST",
      token,
      contentType: "multipart/form-data",
      data: formData,
    });

    revalidateTag("fetchBlogDraftImg");
    revalidateTag("fetchistingDraftImgs");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function deleteImage(id: string, propertyId?: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const url = propertyId
    ? `admin/${id}/image?property=${propertyId}`
    : `admin/${id}/image`;

  try {
    const response = await apiRequest<{ message: string }>(url, {
      method: "DELETE",
      token,
    });

    revalidateTag("fetchistingDraftImgs");
    revalidateTag("fetchAdminProperty");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function uploadBlog(
  cover: { url: string; imageId: string; fileName: string } | null,
  status: "Draft" | "Published",
  prevState: ActionStateType,
  formData: FormData
) {
  if (!cover) {
    return { error: "Please add a blog image" };
  }

  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const data = {
    title: formData.get("title") as string,
    shortDescription: formData.get("shortDescription") as string,
    author: formData.get("author") as string,
    content: formData.get("content") as string,
    estReadTime: Number(formData.get("estReadTime")) as number,
    cover,
    status,
  };

  try {
    const response = await apiRequest<{ message: string }, BlogType>(
      "admin/blog",
      {
        method: "POST",
        token,
        data,
      }
    );

    revalidateTag("fetchAdminBlogs");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function updateBlog(data: BlogType, id: string) {
  if (!data?.cover) {
    return { error: "Please add a blog image" };
  }

  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }, BlogType>(
      `admin/blog/${id}`,
      {
        method: "PATCH",
        token,
        data,
      }
    );

    revalidateTag("fetchBlogDraftImg");
    revalidateTag("fetchAdminBlogs");
    revalidateTag("fetchAdminBlog");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function deleteBlogImage(id: string, blogId?: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const url = blogId ? `admin/${id}/image?blog=${blogId}` : `admin/${id}/image`;

  try {
    const response = await apiRequest<{ message: string }>(url, {
      method: "DELETE",
      token,
    });

    revalidateTag("fetchBlogDraftImg");
    revalidateTag("fetchAdminBlogs");
    revalidateTag("fetchAdminBlog");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function updateAptStatus(status: string, id: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }, { status: string }>(
      `admin/appointments/${id}`,
      {
        method: "PATCH",
        token,
        data: { status },
      }
    );

    revalidateTag("fetchAdminAppointments");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function getAdminAvailability(
  durationInMinutes: number,
  startDate?: string
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  const url = startDate
    ? `admin/appointments/availability?durationInMinutes=${durationInMinutes}&startDate=${startDate}`
    : `admin/appointments/availability?durationInMinutes=${durationInMinutes}`;

  try {
    const response = await apiRequest<{
      data: {
        availability: {
          date: string;
          slots: string[];
        }[];
        timeZone: string;
        nextStartDate: string;
      };
    }>(url, {
      token,
      tag: "fetchAdminAvailabilityForRes",
    });

    return {
      availability: response.data.availability || [],
      timeZone: response.data.timeZone,
      nextStartDate: response.data.nextStartDate,
    };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function rescheduleAptAdmin(
  id: string,
  data: {
    newDate: string;
    newTime: { from: string; to: string };
  }
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { newDate: string; newTime: { from: string; to: string } }
    >(`admin/appointments/${id}/reschedule`, {
      method: "PATCH",
      token,
      data,
    });

    revalidateTag("fetchAdminApt");
    revalidateTag("fetchCustomerApt");
    revalidateTag("fetchAdminAptSingle");
    revalidateTag("fetchAdminAvailabilityForRes");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

// ****************************** CUSTOMER

export async function authenticateCustomer() {
  try {
    const cookieStore = await cookies();
    const tokenObj = cookieStore.get("client-token");
    const token = tokenObj?.value;

    const response = await apiRequest<{
      message: string;
      data: {
        user: {
          _id: string;
          fname: string;
          lname: string;
          email: string;
          admin: string;
          refCode: string;
        };
      } | null;
    }>("customer/authentication", { token });

    if (response.data)
      return {
        ok: true,
        user: response.data.user,
      };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function SignUp(prev: ActionStateType, formData: FormData) {
  const password = formData.get("password") as string;
  const cPassword = formData.get("cPassword") as string;

  if (password !== cPassword) return { error: "Password Does not Match" };

  const data = {
    fname: formData.get("fname") as string,
    lname: formData.get("lname") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    password: formData.get("password") as string,
    refCode: formData.get("refCode") as string | undefined,
  };

  const adminId = formData.get("adminId") as string | undefined;

  const url = adminId
    ? `customer/public/sign-up?adminId=${adminId}`
    : `customer/public/sign-up`;

  try {
    const response = await apiRequest<
      { message: string; data: { token: string } },
      CustomerDataReq
    >(url, {
      method: "POST",
      data,
    });

    experimental_taintUniqueValue(
      "Do not pass the user's token to the client",
      response.data,
      response.data.token
    );

    const cookieStore = cookies();
    (await cookieStore).set({
      name: "client-token",
      value: response.data.token,
      path: "/demo",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: ONE_WEEK_IN_SECONDS,
    });
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function fetchPackages(
  adminId: string | undefined,
  serviceType: string
) {
  const url = adminId
    ? `customer/public/booking/packages?adminId=${adminId}&serviceType=${serviceType}`
    : `customer/public/booking/packages?serviceType=${serviceType}`;

  try {
    const response = await apiRequest<{
      message: string;
      data: PackageResponse;
    }>(url, {
      cache: "force-cache",
      tag: "fetchCustomerPackages",
    });

    return { pkgs: response.data.packages, serviceType };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function fetchAddons(
  adminId: string | undefined,
  serviceType: string
) {
  const url = adminId
    ? `customer/public/booking/add-ons?adminId=${adminId}&serviceType=${serviceType}`
    : `customer/public/booking/add-ons?serviceType=${serviceType}`;

  try {
    const response = await apiRequest<{
      message: string;
      data: { addOns: AddonType[] };
    }>(url, {
      cache: "force-cache",
      tag: "fetchCustomerAddOns",
    });

    return { addOns: response.data.addOns };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function fetchAvailability(
  adminId: string | undefined,
  duration: number,
  startDate?: string
) {
  const url = adminId
    ? `customer/public/booking/availability?adminId=${adminId}&durationInMinutes=${duration}&startDate=${
        startDate ? startDate : undefined
      }`
    : `customer/public/booking/availability?durationInMinutes=${duration}&startDate=${
        startDate ? startDate : undefined
      }`;

  try {
    const response = await apiRequest<{
      message: string;
      data:
        | {
            availability: {
              date: string;
              slots: string[];
            }[];
            timeZone: string;
            nextStartDate: string;
          }
        | string;
    }>(url, {
      // cache: "force-cache",
      tag: "fetchCustomerAvailability",
    });

    if (typeof response.data !== "string") {
      return {
        availability: response.data.availability,
        timeZone: response.data.timeZone,
        nextStartDate: response.data.nextStartDate,
      };
    } else {
      return { message: response.data };
    }
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function BookApt(data: BookingData, adminId?: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  const url = adminId
    ? `customer/private/book-apt?adminId=${adminId}&serviceType=${data.serviceType}`
    : `customer/private/book-apt?serviceType=${data.serviceType}`;

  console.log(data);

  try {
    const response = await apiRequest<{ message: string }, BookingData>(url, {
      method: "POST",
      data,
      token,
    });

    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function cancelApt(id: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<{ message: string }>(
      `customer/private/appointments/${id}`,
      {
        method: "PATCH",
        token,
      }
    );

    revalidateTag("fetchAdminApt");
    revalidateTag("fetchCustomerApt");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function rescheduleAptClient(
  id: string,
  data: {
    newDate: string;
    newTime: { from: string; to: string };
  }
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { newDate: string; newTime: { from: string; to: string } }
    >(`customer/private/appointments/${id}/reschedule`, {
      method: "PATCH",
      token,
      data,
    });

    revalidateTag("fetchAdminApt");
    revalidateTag("fetchCustomerApt");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function getDasboardAvailability(
  durationInMinutes: number,
  startDate?: string
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  const url = startDate
    ? `customer/private/appointments/availability?durationInMinutes=${durationInMinutes}&startDate=${startDate}`
    : `customer/private/appointments/availability?durationInMinutes=${durationInMinutes}`;

  try {
    const response = await apiRequest<{
      data: {
        availability: {
          date: string;
          slots: string[];
        }[];
        timeZone: string;
        nextStartDate: string;
      };
    }>(url, {
      token,
      tag: "fetchCustomerAvailabilityForRes",
    });

    return {
      availability: response.data.availability || [],
      timeZone: response.data.timeZone,
      nextStartDate: response.data.nextStartDate,
    };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function bookAgain(
  appointmentId: string,
  date: string,
  bookedTime: { from: string; to: string },
  note?: string
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  const data = {
    appointmentId,
    date,
    bookedTime,
    note,
  };

  try {
    const response = await apiRequest<
      { message: string },
      {
        appointmentId: string;
        date: string;
        bookedTime: { from: string; to: string };
        note?: string;
      }
    >(`customer/private/book-apt-again`, {
      method: "POST",
      data,
      token,
    });

    revalidateTag("fetchAdminApt");
    revalidateTag("fetchCustomerApt");
    revalidateTag("fetchAdminAptSingle");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function redemReward(rewardId: string) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("client-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { rewardId: string }
    >("customer/private/loyalty/redeem", {
      method: "POST",
      data: { rewardId },
      token,
    });

    revalidateTag("fetchCustomerLoyalty");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}

export async function updateRedemption(
  id: string,
  status: "approved" | "rejected"
) {
  const cookieStore = await cookies();
  const tokenObj = cookieStore.get("admin-token");
  const token = tokenObj?.value;

  try {
    const response = await apiRequest<
      { message: string },
      { id: string; status: "approved" | "rejected" }
    >("admin/loyalty/reward/redeem-reward", {
      method: "PATCH",
      data: { id, status },
      token,
    });

    revalidateTag("fetchAdminReward");
    return { message: response.message };
  } catch (e) {
    if (e instanceof Error) {
      return { error: e.message };
    } else {
      return { error: "An unknown error occurred" };
    }
  }
}
