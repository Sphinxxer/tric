import { redirect } from "next/navigation";

export const metadata = {
  title: "Print Membership Application | TRIC Admin",
};

export default async function MembershipPrintPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}/print`);
}
