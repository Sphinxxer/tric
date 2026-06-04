import { z } from "zod";
import {
  ageSchema,
  consentSchema,
  indianPhoneSchema,
  optionalIndianPhoneSchema,
  optionalText,
  requiredText,
} from "@/lib/validations/shared";

export const membershipApplicationSchema = z.object({
  memberName: requiredText("Member full name"),
  dateOfBirth: requiredText("Date of birth"),
  age: ageSchema,
  gender: requiredText("Gender"),
  phone: indianPhoneSchema,
  whatsappNumber: optionalIndianPhoneSchema,
  address: requiredText("Address"),
  membershipType: optionalText,
  preferredTiming: optionalText,
  swimmingExperience: requiredText("Swimming experience"),
  medicalConditions: optionalText,
  emergencyContactName: requiredText("Emergency contact name"),
  emergencyContactNumber: indianPhoneSchema,
  consent: consentSchema,
});

export type MembershipApplicationInput = z.infer<
  typeof membershipApplicationSchema
>;
