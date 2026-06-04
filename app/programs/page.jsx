import CTASection from "@/components/CTASection";
import FAQList from "@/components/FAQList";
import HelpCard from "@/components/HelpCard";
import InnerPageHeader from "@/components/InnerPageHeader";
import ProgramCard from "@/components/ProgramCard";
import SectionHeader from "@/components/SectionHeader";
import { learningLevels, programs } from "@/data/site";

const programDetails = {
  summer: {
    description:
      "Designed for students who want to use the summer break to learn swimming in a guided and organized setting.",
    bestFor: [
      "First-time learners",
      "Students building water confidence",
      "Basic swimming skills",
      "Regular summer activity",
    ],
  },
  membership: {
    description:
      "Built for swimmers who want a regular routine, coaching support, and steady improvement beyond a short-term program.",
    bestFor: [
      "Monthly learners",
      "Fitness swimmers",
      "Skill improvement",
      "Regular practice",
    ],
  },
  hourly: {
    description:
      "A simple option for casual swimming, practice sessions, trial visits, or fitness swimming based on availability.",
    bestFor: [
      "Casual swimmers",
      "Practice sessions",
      "Trial visits",
      "Fitness swimming",
    ],
  },
};

export const metadata = {
  title: "Swimming Programs | TRIC Sports Academy",
  description:
    "Explore summer swimming classes, regular membership training, and hourly pool access at TRIC Sports Academy in Tirupur.",
};

export default function ProgramsPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="PROGRAMS"
        title="Swimming Programs at TRIC"
        description="Choose the right path for summer learning, regular practice, or hourly pool access."
        highlights={["Summer Classes", "Memberships", "Hourly Access"]}
      />

      <section className="bg-white py-10 md:py-12">
        <div className="container-shell">
          <div className="grid gap-5 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                program={{ ...program, ...programDetails[program.id] }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Learning progression"
            title="How Learning Progresses at TRIC"
            description="The levels below show how swimmers can move from comfort in water to regular practice."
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

      <section className="section-pad bg-white">
        <div className="container-shell">
          <HelpCard
            title="Not Sure Which Program to Choose?"
            description="If you are unsure whether to apply for summer classes, regular membership, or hourly access, contact TRIC and our team will guide you."
          />
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="FAQ"
            title="Program Questions"
            description="Helpful answers for parents, students, members, and hourly swimmers."
          />
          <FAQList />
        </div>
      </section>

      <CTASection />
    </>
  );
}
