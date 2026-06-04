import { redirect } from "next/navigation";

export const metadata = {
  title: "Summer Application Detail | TRIC Admin",
};

export default async function SummerAdminDetailPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}`);
}
