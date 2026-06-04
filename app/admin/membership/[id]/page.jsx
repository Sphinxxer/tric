import { redirect } from "next/navigation";

export const metadata = {
  title: "Membership Application Detail | TRIC Admin",
};

export default async function MembershipAdminDetailPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}`);
}
