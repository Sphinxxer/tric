import ButtonLink from "@/components/ButtonLink";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { academy } from "@/data/site";

export default function HelpCard({
  title = "Need help choosing?",
  description = "Call or WhatsApp TRIC and our team will guide you to the right program.",
  showApply = false,
}) {
  return (
    <div className="rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-black text-[#061A2E]">{title}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-[#5F6B7A]">{description}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <WhatsAppCTA />
        <ButtonLink
          href={`tel:${academy.phone.replaceAll(" ", "")}`}
          variant="outline"
        >
          Call Now
        </ButtonLink>
        {showApply ? (
          <ButtonLink href="/apply" variant="outline">
            Apply Online
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
