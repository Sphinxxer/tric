import { redirect } from "next/navigation";

export const metadata = {
  title: "Summer Application | TRIC Account",
};

export default async function AccountSummerDetailPage({ params }) {
  const { id } = await params;
  redirect(`/applications/${id}`);
}
