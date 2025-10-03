import crypto from "crypto";

export function generateReferralCode(firstName: string): string {
  const safeName = firstName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${safeName}-${randomPart}`;
}
