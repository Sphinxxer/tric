import FAQList from "@/components/FAQList";
import InnerPageHero from "@/components/InnerPageHero";

export const metadata = {
  title: "FAQ | TRIC Sports Academy",
  description:
    "Frequently asked questions about TRIC Sports Academy timings, hourly access, summer classes, membership, and safety.",
};

export default function FAQPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Answers for parents, students, members, and hourly swimmers."
      />
      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell max-w-4xl">
          <FAQList />
        </div>
      </section>
    </>
  );
}
