import { z } from "zod";
import { isValidIndianPhone, normalizeIndianPhone } from "@/lib/utils/applicationNumbers";

export const MAX_STUDENT_PHOTO_SIZE = 2 * 1024 * 1024;
export const STUDENT_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required.`);

export const optionalText = z.string().trim().optional().or(z.literal(""));

export const indianPhoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required.")
  .transform((value) => normalizeIndianPhone(value))
  .refine(isValidIndianPhone, {
    message: "Enter a valid 10-digit Indian mobile number.",
  });

export const optionalIndianPhoneSchema = z
  .union([indianPhoneSchema, z.literal("")])
  .optional();

export const ageSchema = z.coerce
  .number({ message: "Age is required." })
  .int("Age must be a whole number.")
  .min(1, "Age must be at least 1.")
  .max(100, "Age looks too high.");

export const consentSchema = z.literal(true, {
  errorMap: () => ({ message: "Consent is required before submitting." }),
});

export const studentPhotoSchema = z
  .custom<File>(
    (file) => typeof File !== "undefined" && file instanceof File,
    "Student photo is required.",
  )
  .refine((file) => file.size <= MAX_STUDENT_PHOTO_SIZE, {
    message: "Student photo must be 2 MB or smaller.",
  })
  .refine((file) => STUDENT_PHOTO_TYPES.includes(file.type), {
    message: "Student photo must be JPG, PNG, or WEBP.",
  });
