import { z } from "zod";
import {
  indianPhoneSchema,
  optionalIndianPhoneSchema,
  optionalText,
  requiredText,
} from "@/lib/validations/shared";

export const hourlyEnquirySchema = z.object({
  name: requiredText("Name"),
  phone: indianPhoneSchema,
  whatsappNumber: optionalIndianPhoneSchema,
  preferredDate: requiredText("Preferred date"),
  preferredTime: requiredText("Preferred time"),
  numberOfPeople: z.coerce
    .number({ message: "Number of people is required." })
    .int("Number of people must be a whole number.")
    .min(1, "Enter at least 1 person.")
    .max(50, "Please contact TRIC for large group visits."),
  purpose: requiredText("Purpose"),
  message: optionalText,
  consent: z.boolean().optional(),
});

export type HourlyEnquiryInput = z.infer<typeof hourlyEnquirySchema>;
