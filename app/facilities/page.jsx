import ButtonLink from "@/components/ButtonLink";
import FacilityCard from "@/components/FacilityCard";
import GalleryGrid from "@/components/GalleryGrid";
import InnerPageHeader from "@/components/InnerPageHeader";
import SectionHeader from "@/components/SectionHeader";
import { audienceCards, facilities } from "@/data/site";

export const metadata = {
  title: "Facilities | TRIC Sports Academy",
  description:
    "Explore TRIC Sports Academy's 25m pool, changing rooms, showers, parking, parent seating, coach supervision, and safety equipment.",
};

export default function FacilitiesPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="FACILITIES"
        title="Facilities Built Around Better Swimming"
        description="A 25-metre pool, practical amenities, and parent-friendly spaces for a smoother swimming experience."
        highlights={["25m Pool", "Changing Rooms", "Parent Seating", "Safety Equipment"]}
      />

      <section className="bg-white py-10 md:py-12">
        <div className="container-shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => (
              <FacilityCard key={facility.title} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Who it supports"
            title="Designed for Students, Members, and Parents"
            description="The facility is organized to support different swimming needs, from summer classes and regular membership sessions to hourly access."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {audienceCards.map((card) => (
              <article key={card.title} className="premium-card rounded-lg p-6">
                <h3 className="text-xl font-black text-[#061A2E]">
                  {card.title}
                </h3>
                <p className="mt-3 leading-7 text-[#5F6B7A]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Gallery"
            title="A Look Inside TRIC"
            description="Replace these placeholders with real academy photos before launch."
          />
          <div className="mt-10">
            <GalleryGrid />
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#EAF8FF]">
        <div className="container-shell grid gap-8 rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#0077B6]">
              Visit TRIC
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#061A2E]">
              Ready to visit TRIC?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#5F6B7A]">
              Choose a program or contact the team before planning your visit.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <ButtonLink href="/apply">Apply Now</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact TRIC
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
