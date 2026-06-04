import { redirect } from "next/navigation";

export const metadata = {
  title: "Hourly Enquiry Detail | TRIC Admin",
};

export default async function HourlyAdminDetailPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}`);
}
