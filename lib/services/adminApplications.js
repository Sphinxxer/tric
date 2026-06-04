import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";

export const ADMIN_COLLECTIONS = {
  summer: {
    label: "Summer Applications",
    singular: "Summer Application",
    table: "summer_applications",
    numberKey: "application_no",
    nameKey: "student_name",
    phoneKey: "parent_phone",
    dateKey: "created_at",
    printPath: "/admin/summer",
    statuses: ["new", "contacted", "confirmed", "printed", "signed", "archived"],
  },
  membership: {
    label: "Membership Applications",
    singular: "Membership Application",
    table: "membership_applications",
    numberKey: "application_no",
    nameKey: "member_name",
    phoneKey: "phone",
    dateKey: "created_at",
    printPath: "/admin/membership",
    statuses: ["new", "contacted", "confirmed", "printed", "signed", "archived"],
  },
  hourly: {
    label: "Hourly Enquiries",
    singular: "Hourly Enquiry",
    table: "hourly_enquiries",
    numberKey: "enquiry_no",
    nameKey: "name",
    phoneKey: "phone",
    dateKey: "preferred_date",
    printPath: "/admin/hourly",
    statuses: ["new", "contacted", "confirmed", "completed", "cancelled"],
  },
};

export const SETUP_MESSAGE =
  "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable admin login.";

export const UNIFIED_APPLICATION_STATUSES = [
  "new",
  "reviewed",
  "approved",
  "rejected",
  "joined",
  "payment_pending",
];

export function getAdminClient() {
  if (!hasSupabaseConfig()) {
    return { supabase: null, error: SETUP_MESSAGE };
  }

  const supabase = getSupabaseBrowserClient();

  if (!supabase) {
    return { supabase: null, error: SETUP_MESSAGE };
  }

  return { supabase, error: null };
}

export async function getAdminSessionProfile() {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { setupError: error, user: null, profile: null };

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    return { setupError: sessionError.message, user: null, profile: null };
  }

  if (!session?.user) {
    return { setupError: null, user: null, profile: null };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", session.user.id)
    .maybeSingle();

  if (profileError) {
    return { setupError: profileError.message, user: session.user, profile: null };
  }

  return { setupError: null, user: session.user, profile };
}

export async function fetchAdminOverview() {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [
    summerNew,
    membershipNew,
    hourlyNew,
    summerMonth,
    membershipMonth,
    hourlyMonth,
  ] = await Promise.all([
    supabase.from("summer_applications").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("membership_applications").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("hourly_enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("summer_applications").select("id", { count: "exact", head: true }).gte("created_at", monthStart.toISOString()),
    supabase.from("membership_applications").select("id", { count: "exact", head: true }).gte("created_at", monthStart.toISOString()),
    supabase.from("hourly_enquiries").select("id", { count: "exact", head: true }).gte("created_at", monthStart.toISOString()),
  ]);

  const firstError = [
    summerNew,
    membershipNew,
    hourlyNew,
    summerMonth,
    membershipMonth,
    hourlyMonth,
  ].find((result) => result.error);

  if (firstError?.error) return { error: firstError.error.message };

  return {
    data: {
      summerNew: summerNew.count || 0,
      membershipNew: membershipNew.count || 0,
      hourlyNew: hourlyNew.count || 0,
      monthTotal:
        (summerMonth.count || 0) +
        (membershipMonth.count || 0) +
        (hourlyMonth.count || 0),
    },
  };
}

export async function fetchUnifiedAdminOverview() {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [newApplications, monthApplications, summer, membership, hourly] =
    await Promise.all([
      supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .eq("status", "new"),
      supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .gte("submitted_at", monthStart.toISOString()),
      supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .eq("application_type", "summer"),
      supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .eq("application_type", "membership"),
      supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .eq("application_type", "hourly"),
    ]);

  const firstError = [
    newApplications,
    monthApplications,
    summer,
    membership,
    hourly,
  ].find((result) => result.error);

  if (firstError?.error) return { error: firstError.error.message };

  return {
    data: {
      newApplications: newApplications.count || 0,
      monthTotal: monthApplications.count || 0,
      summerTotal: summer.count || 0,
      membershipTotal: membership.count || 0,
      hourlyTotal: hourly.count || 0,
    },
  };
}

export async function fetchUnifiedAdminList() {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from("applications")
    .select("*, students(full_name, dob, age, gender, photo_url)")
    .order("submitted_at", { ascending: false })
    .limit(300);

  if (queryError) return { error: queryError.message };
  return { data: data || [] };
}

export async function fetchUnifiedAdminRecord(id) {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from("applications")
    .select("*, students(*)")
    .eq("id", id)
    .maybeSingle();

  if (queryError) return { error: queryError.message };
  return { data };
}

export async function updateUnifiedAdminStatus(id, status, notes = "") {
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const { error: updateError } = await supabase
    .from("applications")
    .update({ status, admin_notes: notes || null })
    .eq("id", id);

  if (updateError) return { error: updateError.message };

  if (session?.user) {
    await supabase.from("admin_activity_log").insert({
      admin_id: session.user.id,
      application_id: id,
      action: `Updated application status to ${status}`,
    });
  }

  return { ok: true };
}

export async function fetchAdminList(type) {
  const config = ADMIN_COLLECTIONS[type];
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from(config.table)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (queryError) return { error: queryError.message };
  return { data: data || [] };
}

export async function fetchAdminRecord(type, id) {
  const config = ADMIN_COLLECTIONS[type];
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const { data, error: queryError } = await supabase
    .from(config.table)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (queryError) return { error: queryError.message };
  return { data };
}

export async function updateAdminStatus(type, id, status) {
  const config = ADMIN_COLLECTIONS[type];
  const { supabase, error } = getAdminClient();
  if (error || !supabase) return { error };

  const { error: updateError } = await supabase
    .from(config.table)
    .update({ status })
    .eq("id", id);

  if (updateError) return { error: updateError.message };
  return { ok: true };
}
