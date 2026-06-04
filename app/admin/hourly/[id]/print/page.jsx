import { redirect } from "next/navigation";

export const metadata = {
  title: "Print Hourly Enquiry | TRIC Admin",
};

export default async function HourlyPrintPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}/print`);
}
