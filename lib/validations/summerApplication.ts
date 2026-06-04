import { z } from "zod";
import {
  ageSchema,
  consentSchema,
  indianPhoneSchema,
  optionalIndianPhoneSchema,
  optionalText,
  requiredText,
  studentPhotoSchema,
} from "@/lib/validations/shared";

export const summerApplicationSchema = z.object({
  studentName: requiredText("Student full name"),
  studentPhoto: studentPhotoSchema,
  dateOfBirth: requiredText("Date of birth"),
  age: ageSchema,
  gender: requiredText("Gender"),
  parentName: requiredText("Parent/guardian name"),
  parentPhone: indianPhoneSchema,
  whatsappNumber: optionalIndianPhoneSchema,
  address: requiredText("Address"),
  swimmingExperience: requiredText("Swimming experience"),
  preferredBatchTiming: optionalText,
  medicalConditions: optionalText,
  emergencyContactName: requiredText("Emergency contact name"),
  emergencyContactNumber: indianPhoneSchema,
  consent: consentSchema,
});

export type SummerApplicationInput = z.infer<typeof summerApplicationSchema>;
