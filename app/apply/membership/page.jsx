import ApplicationForm from "@/components/ApplicationForm";
import AuthRequired from "@/components/AuthRequired";
import FormSwitcher from "@/components/FormSwitcher";
import InnerPageHeader from "@/components/InnerPageHeader";
import { FORM_DEFINITIONS } from "@/data/forms";

export const metadata = {
  title: "Membership Application | TRIC Sports Academy",
  description:
    "Apply online for regular monthly membership classes at TRIC Sports Academy in Tirupur.",
};

export default function MembershipApplicationPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="MONTHLY / REGULAR MEMBERSHIP"
        title="Membership Application"
        description="For regular swimmers and learners who want consistent practice, coaching support, and progress."
        highlights={["Member Details", "Preferred Timing", "Emergency Contact"]}
      />
      <section className="bg-[#F5F7FA] py-8 md:py-10">
        <AuthRequired>
          <div className="container-shell">
            <FormSwitcher active="membership" />
            <ApplicationForm
              key={FORM_DEFINITIONS.membership.type}
              definition={FORM_DEFINITIONS.membership}
            />
          </div>
        </AuthRequired>
      </section>
    </>
  );
}
