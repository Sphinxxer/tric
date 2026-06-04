import { ClipboardCheck, Droplets, ShieldCheck, Waves } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import InnerPageHeader from "@/components/InnerPageHeader";
import SectionHeader from "@/components/SectionHeader";
import StatCard from "@/components/StatCard";
import { learningLevels, stats } from "@/data/site";

const whyTricCards = [
  {
    icon: ShieldCheck,
    title: "Experienced Coaching",
    description:
      "Guidance for beginners, students, regular learners, and swimmers building a routine.",
  },
  {
    icon: Waves,
    title: "Practical Facilities",
    description:
      "A 25-metre pool supported by changing rooms, showers, parking, and parent seating.",
  },
  {
    icon: Droplets,
    title: "Clean Pool Environment",
    description:
      "A maintained filtration system supports a more comfortable swimming experience.",
  },
  {
    icon: ClipboardCheck,
    title: "Simple Online Applications",
    description:
      "Separate forms make it easier to apply for summer classes, membership, or hourly access.",
  },
];

export const metadata = {
  title: "About TRIC Sports Academy | Swimming Academy in Tirupur",
  description:
    "TRIC Sports Academy has 10+ years of coaching experience and has coached over 15,000 students in Tirupur.",
};

export default function AboutPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="ABOUT TRIC"
        title="A Swimming Academy Built for Tirupur"
        description="TRIC brings coaching experience, a professional pool, and simple enrolment together for students, families, and regular swimmers."
        highlights={["10+ Years Coaching", "15,000+ Students", "25m Pool"]}
      />

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            eyebrow="Credibility"
            title="A Trusted Academy for Students and Swimmers"
            description="TRIC has worked with beginners, students, regular learners, and swimmers who want to build confidence, routine, and better technique in the water."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#EAF8FF]">
        <div className="container-shell max-w-4xl">
          <SectionHeader
            eyebrow="Philosophy"
            title="Swimming Taught With Structure and Care"
            description="Every swimmer starts at a different level. TRIC focuses on helping learners become comfortable in water, understand the basics, and progress through regular practice."
          />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Learning journey"
            title="How Learning Progresses at TRIC"
            description="The path is simple enough for families to understand and flexible enough for different starting levels."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {learningLevels.map((level) => (
              <article key={level.step} className="premium-card rounded-lg p-5">
                <p className="text-sm font-black text-[#00B4D8]">{level.step}</p>
                <h3 className="mt-4 text-lg font-black text-[#061A2E]">
                  {level.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5F6B7A]">
                  {level.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="Parent confidence"
            title="Designed With Parents in Mind"
            description="For families, swimming is both a skill and a responsibility. TRIC supports parents with coach supervision, seating areas, clean facilities, and clear communication through the application process."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {whyTricCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="premium-card rounded-lg p-5">
                  <div className="grid size-11 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-[#061A2E]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5F6B7A]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-8 rounded-lg border border-[#DDEAF3] bg-[#F8FCFF] p-6 shadow-sm md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#0077B6]">
              Next step
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#061A2E]">
              Ready to Choose a Program?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#5F6B7A]">
              Compare the three joining options or go straight to the online
              application page.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <ButtonLink href="/programs">View Programs</ButtonLink>
            <ButtonLink href="/apply" variant="outline">
              Apply Now
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
