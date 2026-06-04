import type { SupabaseClient } from "@supabase/supabase-js";
import {
  APPLICATION_NUMBER_CONFIG,
  APPLICATION_STATUS,
  type ApplicationType,
  formatApplicationNumber,
  normalizePersonName,
} from "@/lib/utils/applicationNumbers";

export { APPLICATION_STATUS, formatApplicationNumber, normalizePersonName };
export type { ApplicationType };

export async function getNextApplicationNumber(
  supabase: SupabaseClient,
  type: ApplicationType,
  year = new Date().getFullYear(),
) {
  const config = APPLICATION_NUMBER_CONFIG[type];
  const prefix = `${config.prefix}-${year}-`;

  const { data, error } = await supabase
    .from(config.table)
    .select(config.column)
    .like(config.column, `${prefix}%`)
    .order(config.column, { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw error;
  }

  const latestNumber = data?.[config.column] as string | undefined;
  const latestSequence = latestNumber
    ? Number(latestNumber.replace(prefix, ""))
    : 0;

  return formatApplicationNumber(type, year, latestSequence + 1);
}

export async function checkSummerDuplicate(
  supabase: SupabaseClient,
  input: {
    studentName: string;
    dateOfBirth: string;
    parentPhone: string;
  },
) {
  const { data, error } = await supabase.rpc("summer_application_exists", {
    input_student_name: normalizePersonName(input.studentName),
    input_date_of_birth: input.dateOfBirth,
    input_parent_phone: input.parentPhone.trim(),
  });

  if (error) {
    throw error;
  }

  return Boolean(data);
}

export async function checkMembershipDuplicate(
  supabase: SupabaseClient,
  input: {
    memberName: string;
    dateOfBirth: string;
    phone: string;
  },
) {
  const { data, error } = await supabase.rpc("membership_application_exists", {
    input_member_name: normalizePersonName(input.memberName),
    input_date_of_birth: input.dateOfBirth,
    input_phone: input.phone.trim(),
  });

  if (error) {
    throw error;
  }

  return Boolean(data);
}

export function shouldBlockHourlyDuplicate() {
  return false;
}
