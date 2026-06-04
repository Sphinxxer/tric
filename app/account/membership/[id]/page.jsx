import { redirect } from "next/navigation";

export const metadata = {
  title: "Membership Application | TRIC Account",
};

export default async function AccountMembershipDetailPage({ params }) {
  const { id } = await params;
  redirect(`/applications/${id}`);
}
