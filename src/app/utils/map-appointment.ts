import { DateTime } from "luxon";
import { IAppointment } from "../models/appointments";
import { ICustomer } from "../models/customer";

export function mapAppointmentToUI(a: IAppointment) {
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

  return {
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
}

export function mapAppointmentToCalendar(apt: IAppointment) {
  const { status } = apt;

  const dateTimeStart = DateTime.fromISO(`${apt.date}T${apt.bookedTime.from}`, {
    zone: "America/New_York",
  });
  const start = dateTimeStart.toISO();

  const dateTimeEnd = DateTime.fromISO(`${apt.date}T${apt.bookedTime.to}`, {
    zone: "America/New_York",
  });
  const end = dateTimeEnd.toISO();

  const customerObj = apt.customer as ICustomer;
  const customer = {
    firstName: customerObj.fname,
    lastName: customerObj.fname,
    email: customerObj.email,
    phone: customerObj.phone,
  };

  const id = apt._id as string;

  return {
    id,
    title: `${apt.packageSnapshot.name} with ${customerObj.fname} ${customerObj.lname}`,
    start: start!,
    end: end!,
    type: apt.packageSnapshot.name,
    customer: customer,
    status,
  };
}
