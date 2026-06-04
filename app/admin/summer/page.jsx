import { redirect } from "next/navigation";

export const metadata = {
  title: "Summer Applications | TRIC Admin",
};

export default function SummerAdminPage() {
  redirect("/admin/applications?type=summer");
}
