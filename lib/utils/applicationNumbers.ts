export type ApplicationType = "summer" | "membership" | "hourly";

export const APPLICATION_STATUS = {
  summer: ["new", "contacted", "confirmed", "printed", "signed", "archived"],
  membership: ["new", "contacted", "confirmed", "printed", "signed", "archived"],
  hourly: ["new", "contacted", "confirmed", "completed", "cancelled"],
} as const;

export const APPLICATION_NUMBER_CONFIG = {
  summer: {
    table: "summer_applications",
    column: "application_no",
    prefix: "TRIC-SUM",
  },
  membership: {
    table: "membership_applications",
    column: "application_no",
    prefix: "TRIC-MEM",
  },
  hourly: {
    table: "hourly_enquiries",
    column: "enquiry_no",
    prefix: "TRIC-HR",
  },
} as const;

export function normalizePersonName(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function normalizeIndianPhone(value: string) {
  return value.replace(/[\s-]/g, "").replace(/^0/, "");
}

export function isValidIndianPhone(value: string) {
  return /^(\+91)?[6-9]\d{9}$/.test(normalizeIndianPhone(value));
}

export function formatApplicationNumber(
  type: ApplicationType,
  year = new Date().getFullYear(),
  sequence = 1,
) {
  const prefix = APPLICATION_NUMBER_CONFIG[type].prefix;
  return `${prefix}-${year}-${String(sequence).padStart(4, "0")}`;
}

export function formatTimestampFallbackNumber(
  type: ApplicationType,
  date = new Date(),
) {
  const prefix = APPLICATION_NUMBER_CONFIG[type].prefix;
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
    "-",
    String(date.getHours()).padStart(2, "0"),
    String(date.getMinutes()).padStart(2, "0"),
    String(date.getSeconds()).padStart(2, "0"),
  ].join("");

  return `${prefix}-${stamp}`;
}
