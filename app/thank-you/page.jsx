import ButtonLink from "@/components/ButtonLink";
import InnerPageHero from "@/components/InnerPageHero";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export const metadata = {
  title: "Thank You | TRIC Sports Academy",
  description:
    "Thank you for contacting TRIC Sports Academy. Our team will contact you shortly.",
};

export default function ThankYouPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="Submission received"
        title="Thank you. Your application has been submitted successfully."
        description="TRIC Sports Academy will contact you shortly with the next steps."
      />
      <section className="section-pad bg-white">
        <div className="container-shell flex flex-col items-start gap-4 sm:flex-row">
          <ButtonLink href="/" variant="outline">
            Back to Home
          </ButtonLink>
          <WhatsAppCTA />
        </div>
      </section>
    </>
  );
}
