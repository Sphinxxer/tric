import { redirect } from "next/navigation";

export const metadata = {
  title: "Print Summer Application | TRIC Admin",
};

export default async function SummerPrintPage({ params }) {
  const { id } = await params;
  redirect(`/admin/applications/${id}/print`);
}
