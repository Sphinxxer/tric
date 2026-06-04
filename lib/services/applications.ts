import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";
import { uploadSummerStudentPhoto } from "@/lib/storage/studentPhotos";
import { submitUnifiedApplication } from "@/lib/services/unifiedApplications";
import {
  formatTimestampFallbackNumber,
  normalizeIndianPhone,
  normalizePersonName,
  type ApplicationType,
} from "@/lib/utils/applicationNumbers";

const SETUP_ERROR =
  "Backend is not connected yet. Please configure Supabase environment variables.";

export type ServiceResult = {
  ok: boolean;
  message: string;
  referenceNo?: string;
};

function getClientOrSetupError() {
  if (!hasSupabaseConfig()) {
    return { error: SETUP_ERROR, supabase: null };
  }

  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { error: SETUP_ERROR, supabase: null };
  }

  return { error: null, supabase };
}

async function getRequiredSession(supabase: SupabaseClient) {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    return { session: null, error: error.message };
  }

  if (!session?.user) {
    return {
      session: null,
      error: "Please login to submit your application and track its status.",
    };
  }

  return { session, error: null };
}

function nextReference(type: ApplicationType) {
  // TODO: Replace timestamp fallback with database-backed sequential number RPC.
  return formatTimestampFallbackNumber(type);
}

export async function checkDuplicateSummerApplication(
  studentName: string,
  dateOfBirth: string,
  parentPhone: string,
) {
  const { error, supabase } = getClientOrSetupError();
  if (error || !supabase) return { ok: false, error: error || SETUP_ERROR };

  const sessionResult = await getRequiredSession(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, error: sessionResult.error };
  }

  const { data, error: rpcError } = await supabase.rpc(
    "summer_application_exists",
    {
      input_user_id: sessionResult.session.user.id,
      input_student_name: normalizePersonName(studentName),
      input_date_of_birth: dateOfBirth,
      input_parent_phone: normalizeIndianPhone(parentPhone),
    },
  );

  if (rpcError) {
    return { ok: false, error: rpcError.message };
  }

  return { ok: true, exists: Boolean(data) };
}

export async function checkDuplicateMembershipApplication(
  memberName: string,
  dateOfBirth: string,
  phone: string,
) {
  const { error, supabase } = getClientOrSetupError();
  if (error || !supabase) return { ok: false, error: error || SETUP_ERROR };

  const sessionResult = await getRequiredSession(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, error: sessionResult.error };
  }

  const { data, error: rpcError } = await supabase.rpc(
    "membership_application_exists",
    {
      input_user_id: sessionResult.session.user.id,
      input_member_name: normalizePersonName(memberName),
      input_date_of_birth: dateOfBirth,
      input_phone: normalizeIndianPhone(phone),
    },
  );

  if (rpcError) {
    return { ok: false, error: rpcError.message };
  }

  return { ok: true, exists: Boolean(data) };
}

export async function submitSummerApplication(data: Record<string, unknown>) {
  const { error, supabase } = getClientOrSetupError();
  if (error || !supabase) return { ok: false, message: error || SETUP_ERROR };

  const sessionResult = await getRequiredSession(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, message: sessionResult.error };
  }

  const duplicate = await checkDuplicateSummerApplication(
    String(data.studentName || ""),
    String(data.dateOfBirth || ""),
    String(data.parentPhone || ""),
  );

  if (duplicate.ok && duplicate.exists) {
    return {
      ok: false,
      message:
        "An application with these student details already exists in your account. Please contact TRIC Sports Academy if you need to update it.",
    };
  }

  if (!duplicate.ok) {
    return { ok: false, message: duplicate.error || "Could not check duplicate records." };
  }

  const applicationNo = nextReference("summer");
  const photo = data.studentPhoto as File | undefined;

  if (!photo) {
    return { ok: false, message: "Student photo is required." };
  }

  const upload = await uploadSummerStudentPhoto({
    supabase,
    applicationNo,
    file: photo,
  });

  if (!upload.ok) {
    return { ok: false, message: upload.error };
  }

  const { error: insertError } = await supabase.from("summer_applications").insert({
    user_id: sessionResult.session.user.id,
    application_no: applicationNo,
    student_name: data.studentName,
    student_photo_path: upload.path,
    student_photo_url: upload.publicUrl,
    date_of_birth: data.dateOfBirth,
    age: Number(data.age),
    gender: data.gender,
    parent_name: data.parentName,
    parent_phone: normalizeIndianPhone(String(data.parentPhone || "")),
    whatsapp_number: data.whatsappNumber
      ? normalizeIndianPhone(String(data.whatsappNumber))
      : null,
    address: data.address,
    swimming_experience: data.swimmingExperience,
    preferred_batch: data.preferredBatchTiming || null,
    medical_conditions: data.medicalConditions || null,
    emergency_contact_name: data.emergencyContactName,
    emergency_contact_number: normalizeIndianPhone(
      String(data.emergencyContactNumber || ""),
    ),
    consent_accepted: Boolean(data.consent),
  });

  if (insertError) {
    return { ok: false, message: insertError.message };
  }

  return {
    ok: true,
    referenceNo: applicationNo,
    message:
      "Your application has been submitted successfully. You can view its status in your account.",
  };
}

export async function submitMembershipApplication(data: Record<string, unknown>) {
  const { error, supabase } = getClientOrSetupError();
  if (error || !supabase) return { ok: false, message: error || SETUP_ERROR };

  const sessionResult = await getRequiredSession(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, message: sessionResult.error };
  }

  const duplicate = await checkDuplicateMembershipApplication(
    String(data.memberName || ""),
    String(data.dateOfBirth || ""),
    String(data.phone || ""),
  );

  if (duplicate.ok && duplicate.exists) {
    return {
      ok: false,
      message:
        "A membership application with these details already exists in your account. Please contact TRIC Sports Academy if you need to update it.",
    };
  }

  if (!duplicate.ok) {
    return { ok: false, message: duplicate.error || "Could not check duplicate records." };
  }

  const applicationNo = nextReference("membership");

  const { error: insertError } = await supabase
    .from("membership_applications")
    .insert({
      user_id: sessionResult.session.user.id,
      application_no: applicationNo,
      member_name: data.memberName,
      date_of_birth: data.dateOfBirth,
      age: Number(data.age),
      gender: data.gender,
      phone: normalizeIndianPhone(String(data.phone || "")),
      whatsapp_number: data.whatsappNumber
        ? normalizeIndianPhone(String(data.whatsappNumber))
        : null,
      address: data.address,
      membership_type: data.membershipType || null,
      preferred_timing: data.preferredTiming || null,
      swimming_experience: data.swimmingExperience,
      medical_conditions: data.medicalConditions || null,
      emergency_contact_name: data.emergencyContactName,
      emergency_contact_number: normalizeIndianPhone(
        String(data.emergencyContactNumber || ""),
      ),
      consent_accepted: Boolean(data.consent),
    });

  if (insertError) {
    return { ok: false, message: insertError.message };
  }

  return {
    ok: true,
    referenceNo: applicationNo,
    message:
      "Your application has been submitted successfully. You can view its status in your account.",
  };
}

export async function submitHourlyEnquiry(data: Record<string, unknown>) {
  const { error, supabase } = getClientOrSetupError();
  if (error || !supabase) return { ok: false, message: error || SETUP_ERROR };

  const sessionResult = await getRequiredSession(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, message: sessionResult.error };
  }

  const enquiryNo = nextReference("hourly");

  const { error: insertError } = await supabase.from("hourly_enquiries").insert({
    user_id: sessionResult.session.user.id,
    enquiry_no: enquiryNo,
    name: data.name,
    phone: normalizeIndianPhone(String(data.phone || "")),
    whatsapp_number: data.whatsappNumber
      ? normalizeIndianPhone(String(data.whatsappNumber))
      : null,
    preferred_date: data.preferredDate,
    preferred_time: data.preferredTime,
    number_of_people: Number(data.numberOfPeople),
    purpose: data.purpose,
    message: data.message || null,
  });

  if (insertError) {
    return { ok: false, message: insertError.message };
  }

  return {
    ok: true,
    referenceNo: enquiryNo,
    message:
      "Your application has been submitted successfully. You can view its status in your account.",
  };
}

export async function submitApplication(
  type: ApplicationType,
  data: Record<string, unknown>,
) {
  return submitUnifiedApplication(type, data);
}
