import { redirect } from "next/navigation";

export const metadata = {
  title: "Membership Applications | TRIC Admin",
};

export default function MembershipAdminPage() {
  redirect("/admin/applications?type=membership");
}
