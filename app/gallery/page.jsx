import GalleryGrid from "@/components/GalleryGrid";
import InnerPageHero from "@/components/InnerPageHero";
import SectionHeader from "@/components/SectionHeader";

export const metadata = {
  title: "Gallery | TRIC Sports Academy",
  description:
    "View placeholder gallery images for TRIC Sports Academy's pool, class environment, and facility areas.",
};

export default function GalleryPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="Gallery"
        title="Inside TRIC Sports Academy"
        description="A simple gallery structure for pool views, class moments, and facility photos. Replace placeholders with real academy images before launch."
      />
      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Academy images"
            title="Pool, Classes, and Facility Areas"
            description="These local placeholders keep the layout production-ready while real images are prepared."
          />
          <div className="mt-10">
            <GalleryGrid />
          </div>
        </div>
      </section>
    </>
  );
}
