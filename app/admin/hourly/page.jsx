import { redirect } from "next/navigation";

export const metadata = {
  title: "Hourly Enquiries | TRIC Admin",
};

export default function HourlyAdminPage() {
  redirect("/admin/applications?type=hourly");
}
