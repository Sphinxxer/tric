import type { SupabaseClient } from "@supabase/supabase-js";

const STUDENT_PHOTO_BUCKET = "student-photos";
const STUDENT_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_STUDENT_PHOTO_SIZE = 2 * 1024 * 1024;

function getExtension(file: File) {
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  return "jpg";
}

export function validateStudentPhoto(file: File) {
  if (!STUDENT_PHOTO_TYPES.includes(file.type)) {
    return "Upload a JPG, PNG, or WEBP image.";
  }

  if (file.size > MAX_STUDENT_PHOTO_SIZE) {
    return "Photo must be 2 MB or smaller.";
  }

  return null;
}

export async function uploadSummerStudentPhoto({
  supabase,
  applicationNo,
  file,
}: {
  supabase: SupabaseClient;
  applicationNo: string;
  file: File;
}) {
  const validationError = validateStudentPhoto(file);

  if (validationError) {
    return { ok: false as const, error: validationError };
  }

  const extension = getExtension(file);
  const path = `summer-applications/${applicationNo}/student-photo.${extension}`;

  const { error } = await supabase.storage
    .from(STUDENT_PHOTO_BUCKET)
    .upload(path, file, {
      upsert: true,
      contentType: file.type,
    });

  if (error) {
    return {
      ok: false as const,
      error:
        "Could not upload the student photo. Please check Supabase Storage setup.",
    };
  }

  const { data } = supabase.storage
    .from(STUDENT_PHOTO_BUCKET)
    .getPublicUrl(path);

  return {
    ok: true as const,
    path,
    publicUrl: data.publicUrl,
  };
}

export async function uploadStudentPhotoForStudent({
  supabase,
  userId,
  studentId,
  file,
}: {
  supabase: SupabaseClient;
  userId: string;
  studentId: string;
  file: File;
}) {
  const validationError = validateStudentPhoto(file);

  if (validationError) {
    return { ok: false as const, error: validationError };
  }

  const extension = getExtension(file);
  const path = `${userId}/${studentId}/student-photo.${extension}`;

  const { error } = await supabase.storage
    .from(STUDENT_PHOTO_BUCKET)
    .upload(path, file, {
      upsert: true,
      contentType: file.type,
    });

  if (error) {
    return {
      ok: false as const,
      error:
        "Could not upload the student photo. Please check Supabase Storage setup.",
    };
  }

  const { data } = supabase.storage
    .from(STUDENT_PHOTO_BUCKET)
    .getPublicUrl(path);

  return {
    ok: true as const,
    path,
    publicUrl: data.publicUrl,
  };
}
