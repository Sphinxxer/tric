import ApplyChoiceCard from "@/components/ApplyChoiceCard";
import HelpCard from "@/components/HelpCard";
import InnerPageHeader from "@/components/InnerPageHeader";
import SectionHeader from "@/components/SectionHeader";
import { applicationChoices, applyReasons } from "@/data/site";

export const metadata = {
  title: "Apply Online | TRIC Sports Academy",
  description:
    "Apply online for summer swimming classes, regular membership, or hourly pool access at TRIC Sports Academy.",
};

export default function ApplyPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="APPLY ONLINE"
        title="Choose the Right Application"
        description="Login to submit an application and track your form status from your TRIC account."
        highlights={["Summer Form", "Membership Form", "Hourly Enquiry"]}
      />

      <section className="bg-[#F5F7FA] py-10 md:py-12">
        <div className="container-shell">
          <div className="grid gap-5 lg:grid-cols-3">
            {applicationChoices.map((choice) => (
              <ApplyChoiceCard key={choice.id} choiceId={choice.id} />
            ))}
          </div>
          <p className="mt-6 rounded-lg border border-[#DDEAF3] bg-white px-5 py-4 text-sm font-bold leading-6 text-[#475569]">
            Please choose the form that matches your requirement. If you are not
            logged in, you will be taken to login first and returned to the
            selected form.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            eyebrow="Form records"
            title="Why Separate Forms?"
            description="Each program has different details, duration, and record requirements. Keeping the forms separate helps TRIC respond faster and maintain cleaner records."
          />
          <div className="grid gap-4">
            {applyReasons.map((reason) => (
              <div
                key={reason}
                className="rounded-lg border border-[#DDEAF3] bg-[#F5F7FA] p-5 text-sm font-bold leading-6 text-[#061A2E]"
              >
                {reason}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#EAF8FF]">
        <div className="container-shell">
          <HelpCard />
        </div>
      </section>
    </>
  );
}
