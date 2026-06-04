import ApplicationViewPage from "@/components/account/ApplicationViewPage";

export const metadata = {
  title: "Application Details | TRIC Sports Academy",
};

export default async function ApplicationDetailsRoutePage({ params }) {
  const { id } = await params;
  return <ApplicationViewPage id={id} />;
}
