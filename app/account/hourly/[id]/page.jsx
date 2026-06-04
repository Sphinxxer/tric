import { redirect } from "next/navigation";

export const metadata = {
  title: "Hourly Enquiry | TRIC Account",
};

export default async function AccountHourlyDetailPage({ params }) {
  const { id } = await params;
  redirect(`/applications/${id}`);
}
