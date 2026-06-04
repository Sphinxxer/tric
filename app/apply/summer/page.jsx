import ApplicationForm from "@/components/ApplicationForm";
import AuthRequired from "@/components/AuthRequired";
import FormSwitcher from "@/components/FormSwitcher";
import InnerPageHeader from "@/components/InnerPageHeader";
import { FORM_DEFINITIONS } from "@/data/forms";

export const metadata = {
  title: "Summer Class Application | TRIC Sports Academy",
  description:
    "Apply online for TRIC Sports Academy's 3-month summer swimming class program in Tirupur.",
};

export default function SummerApplicationPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="3-MONTH SUMMER PROGRAM"
        title="Summer Class Application"
        description="For students joining the 3-month summer program. Keep parent details and a clear student photo ready before submitting."
        highlights={["Student Details", "Photo Upload", "Parent Contact"]}
      />
      <section className="bg-[#F5F7FA] py-8 md:py-10">
        <AuthRequired>
          <div className="container-shell">
            <FormSwitcher active="summer" />
            <ApplicationForm
              key={FORM_DEFINITIONS.summer.type}
              definition={FORM_DEFINITIONS.summer}
            />
          </div>
        </AuthRequired>
      </section>
    </>
  );
}
