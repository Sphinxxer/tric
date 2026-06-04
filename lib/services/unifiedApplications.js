import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";
import { uploadStudentPhotoForStudent } from "@/lib/storage/studentPhotos";
import { formatTimestampFallbackNumber, normalizeIndianPhone } from "@/lib/utils/applicationNumbers";

const SETUP_ERROR =
  "Backend is not connected yet. Please configure Supabase environment variables.";

export const APPLICATION_STATUSES = [
  "new",
  "reviewed",
  "approved",
  "rejected",
  "joined",
  "payment_pending",
];

function getClient() {
  if (!hasSupabaseConfig()) return { supabase: null, error: SETUP_ERROR };
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { supabase: null, error: SETUP_ERROR };
  return { supabase, error: null };
}

async function getSessionOrError(supabase) {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) return { session: null, error: error.message };
  if (!session?.user) {
    return {
      session: null,
      error: "Please login to submit your application and track its status.",
    };
  }

  return { session, error: null };
}

function applicationNo(type) {
  return formatTimestampFallbackNumber(type);
}

function applicationType(type) {
  if (type === "summer") return "summer";
  if (type === "membership") return "membership";
  return "hourly";
}

function getBatchKey(type, data) {
  if (type === "summer") {
    return data.preferredBatchTiming || data.preferredBatch || "";
  }
  if (type === "membership") {
    return data.preferredTiming || "";
  }
  return data.preferredTime || "";
}

function getPreferredDate(type, data) {
  if (type === "hourly") return data.preferredDate || null;
  if (type === "membership") return data.preferredStartDate || null;
  return null;
}

function getSkillLevel(data) {
  return data.skillLevel || data.swimmingExperience || "";
}

function mapCommonStudentData(type, data, user) {
  return {
    fullName:
      data.studentName ||
      data.memberName ||
      data.name ||
      user.user_metadata?.full_name ||
      user.email,
    dob: data.dateOfBirth || null,
    age: data.age ? Number(data.age) : null,
    gender: data.gender || null,
  };
}

function cleanFormData(data, user, photoUrl) {
  return JSON.parse(
    JSON.stringify({
      ...data,
      studentPhoto: undefined,
      parent_email: user.email,
      phone: data.phone ? normalizeIndianPhone(String(data.phone)) : data.phone,
      parentPhone: data.parentPhone
        ? normalizeIndianPhone(String(data.parentPhone))
        : data.parentPhone,
      student_photo_url: photoUrl,
    }),
  );
}

export async function submitUnifiedApplication(type, data) {
  const { supabase, error } = getClient();
  if (error || !supabase) return { ok: false, message: error || SETUP_ERROR };

  const sessionResult = await getSessionOrError(supabase);
  if (sessionResult.error || !sessionResult.session) {
    return { ok: false, message: sessionResult.error };
  }

  const user = sessionResult.session.user;
  const normalizedType = applicationType(type);
  const studentData = mapCommonStudentData(type, data, user);

  if (normalizedType !== "hourly") {
    const { data: duplicate, error: duplicateError } = await supabase
      .from("applications")
      .select("id")
      .eq("user_id", user.id)
      .eq("application_type", normalizedType)
      .eq("student_name_key", String(studentData.fullName || "").trim().toLowerCase())
      .eq("student_dob", studentData.dob)
      .eq("duplicate_key", getBatchKey(type, data))
      .maybeSingle();

    if (duplicateError) return { ok: false, message: duplicateError.message };

    if (duplicate) {
      return {
        ok: false,
        message: "You have already submitted this application for this student.",
      };
    }
  }

  const { data: student, error: studentError } = await supabase
    .from("students")
    .insert({
      user_id: user.id,
      full_name: studentData.fullName,
      dob: studentData.dob,
      age: studentData.age,
      gender: studentData.gender,
    })
    .select("*")
    .single();

  if (studentError) return { ok: false, message: studentError.message };

  let photoUrl = null;
  const photo = data.studentPhoto;

  if (photo instanceof File) {
    const upload = await uploadStudentPhotoForStudent({
      supabase,
      userId: user.id,
      studentId: student.id,
      file: photo,
    });

    if (!upload.ok) return { ok: false, message: upload.error };

    photoUrl = upload.publicUrl;
    await supabase.from("students").update({ photo_url: photoUrl }).eq("id", student.id);
  }

  const referenceNo = applicationNo(type);
  const { error: insertError } = await supabase.from("applications").insert({
    application_no: referenceNo,
    user_id: user.id,
    student_id: student.id,
    application_type: normalizedType,
    status: "new",
    student_name_key: String(studentData.fullName || "").trim().toLowerCase(),
    student_dob: studentData.dob,
    duplicate_key: getBatchKey(type, data),
    preferred_batch: data.preferredBatchTiming || data.preferredBatch || null,
    preferred_time: data.preferredTime || data.preferredTiming || null,
    preferred_date: getPreferredDate(type, data),
    session_month: data.preferredMonth || null,
    skill_level: getSkillLevel(data) || null,
    membership_type: data.membershipType || null,
    form_data: cleanFormData(data, user, photoUrl),
  });

  if (insertError) return { ok: false, message: insertError.message };

  return {
    ok: true,
    referenceNo,
    message:
      "Your application has been submitted successfully. You can view its status in your dashboard.",
  };
}

export async function fetchMyUnifiedApplications() {
  const { supabase, error } = getClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from("applications")
    .select("*, students(full_name, dob, age, gender, photo_url)")
    .order("submitted_at", { ascending: false });

  if (queryError) return { error: queryError.message };
  return { data: data || [] };
}

export async function fetchUnifiedApplication(id) {
  const { supabase, error } = getClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from("applications")
    .select("*, students(*)")
    .eq("id", id)
    .maybeSingle();

  if (queryError) return { error: queryError.message };
  return { data };
}

export async function fetchAllUnifiedApplications() {
  return fetchMyUnifiedApplications();
}

export async function updateUnifiedApplicationStatus(id, status, notes = "") {
  const { supabase, error } = getClient();
  if (error || !supabase) return { error };

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const { error: updateError } = await supabase
    .from("applications")
    .update({
      status,
      admin_notes: notes || null,
    })
    .eq("id", id);

  if (updateError) return { error: updateError.message };

  if (session?.user) {
    await supabase.from("admin_activity_log").insert({
      admin_id: session.user.id,
      application_id: id,
      action: `Updated status to ${status}`,
    });
  }

  return { ok: true };
}
