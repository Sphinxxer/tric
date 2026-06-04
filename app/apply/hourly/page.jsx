import ApplicationForm from "@/components/ApplicationForm";
import AuthRequired from "@/components/AuthRequired";
import FormSwitcher from "@/components/FormSwitcher";
import InnerPageHeader from "@/components/InnerPageHeader";
import { FORM_DEFINITIONS } from "@/data/forms";

export const metadata = {
  title: "Hourly Access Enquiry | TRIC Sports Academy",
  description:
    "Enquire online for hourly pool access at TRIC Sports Academy in Tirupur.",
};

export default function HourlyApplicationPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="HOURLY POOL ACCESS"
        title="Hourly Access Enquiry"
        description="For casual swimming, trial visits, practice sessions, or fitness swimming based on availability."
        highlights={["Hourly Access", "Preferred Time", "Quick Enquiry"]}
      />
      <section className="bg-[#F5F7FA] py-8 md:py-10">
        <AuthRequired>
          <div className="container-shell">
            <FormSwitcher active="hourly" />
            <ApplicationForm
              key={FORM_DEFINITIONS.hourly.type}
              definition={FORM_DEFINITIONS.hourly}
            />
          </div>
        </AuthRequired>
      </section>
    </>
  );
}
