import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ButtonLink from "@/components/ButtonLink";
import CTASection from "@/components/CTASection";
import ImageFrame from "@/components/ImageFrame";
import MapPlaceholder from "@/components/MapPlaceholder";
import SectionHeader from "@/components/SectionHeader";
import TimingsCard from "@/components/TimingsCard";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import {
  academy,
  applicationChoices,
  facilities,
  heroImage,
  programs,
  stats,
} from "@/data/site";

const facilityLabels = {
  "25m International-Standard Pool": "25m Pool",
  "Parent Seating Area": "Parent Seating",
};

const heroBadges = [
  "25m Pool",
  "10+ Years Coaching",
  "15,000+ Students",
  "5:30 AM – 7 PM",
];

export default function HomePage() {
  return (
    <>
      <section className="navy-gradient relative isolate text-white">
        <div className="pointer-events-none absolute inset-0 lane-pattern opacity-40" />
        <div className="container-shell relative z-10 grid gap-6 py-6 md:grid-cols-[1fr_0.95fr] md:items-center md:py-8 lg:min-h-[calc(100svh-64px)] xl:grid-cols-[1.02fr_0.98fr]">
          <div className="max-w-4xl">
            <p className="mb-3 inline-flex rounded-md border border-white/20 bg-white/8 px-3 py-2 text-xs font-black uppercase tracking-[0.16em] text-cyan-100">
              TRIC Sports Academy, Tirupur
            </p>
            <h1 className="max-w-[900px] text-[2.3rem] font-black leading-[0.98] sm:text-5xl lg:text-[3.25rem] xl:text-[3.85rem]">
              Tirupur’s Professional Swimming Academy
            </h1>
            <p className="mt-3 max-w-[620px] text-base leading-7 text-slate-200 sm:text-lg">
              Train in a 25-metre pool with experienced coaching, clean
              facilities, and simple applications for summer classes,
              memberships, and hourly access.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/login?redirect=/apply" variant="light" className="min-h-12 py-2.5">
                Apply Online
              </ButtonLink>
              <ButtonLink href="/programs" variant="secondary" className="min-h-12 py-2.5">
                View Programs
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="min-h-12 py-2.5">
                Contact TRIC
              </ButtonLink>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/14 bg-white/8 px-3 py-2 text-xs font-black text-cyan-100"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <ImageFrame
              src={heroImage}
              alt="TRIC Sports Academy pool placeholder"
              className="h-[260px] sm:h-[300px] lg:h-[340px] xl:h-[380px]"
              priority
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-white/18 bg-white/95 p-3 text-[#061A2E] shadow-2xl backdrop-blur sm:left-auto sm:right-3 sm:w-64">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#0077B6]">
                JOIN TRIC
              </p>
              <p className="mt-1 text-sm font-black leading-5">
                Summer classes, memberships, and hourly access
              </p>
              <Link
                href="/apply"
                className="focus-ring mt-3 inline-flex min-h-9 items-center justify-center rounded-md bg-[#061A2E] px-4 text-sm font-black text-white transition hover:bg-[#0077B6]"
              >
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF8FF] py-12 md:py-14">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Trust stats"
            title="Trusted Swimming Training in Tirupur"
            description="A focused academy for students, regular learners, and swimmers who want a reliable place to learn and practice."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article
                  key={stat.label}
                  className="rounded-lg border border-[#DDEAF3] bg-white p-5 shadow-sm"
                >
                  <Icon className="text-[#0077B6]" size={24} />
                  <p className="mt-4 text-3xl font-black text-[#061A2E]">
                    {stat.value}
                  </p>
                  <h3 className="mt-1 text-sm font-black uppercase tracking-[0.12em] text-[#475569]">
                    {stat.label}
                  </h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Programs"
            title="Choose How You Want to Join"
            description="Select the option that fits your goal. Each program has a separate application so the process stays simple."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <article
                  key={program.id}
                  className="flex h-full flex-col rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#00B4D8]/60 hover:shadow-lg"
                >
                  <div className="grid size-12 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
                    <Icon size={24} />
                  </div>
                  <p className="mt-5 w-fit rounded-md bg-[#EAF8FF] px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#0077B6]">
                    {program.type}
                  </p>
                  <h3 className="mt-4 text-2xl font-black text-[#061A2E]">
                    {program.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#475569]">
                    {program.description}
                  </p>
                  <div className="mt-5 flex gap-3 rounded-md border border-[#DDEAF3] bg-[#F5F7FA] p-3">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-[#0077B6]"
                      size={18}
                    />
                    <p className="text-sm font-bold text-[#061A2E]">
                      Best for: {program.bestFor[0]}
                    </p>
                  </div>
                  <div className="mt-auto pt-7">
                    <Link
                      href={program.href}
                      className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#061A2E] px-4 text-sm font-black text-white transition hover:bg-[#0077B6]"
                    >
                      <span>{program.cta}</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Facilities"
              title="Facilities That Make Swimming Easier"
              description="Everything needed for a comfortable pool visit — from changing rooms and showers to parent seating and safety equipment."
            />
            <ButtonLink href="/facilities" variant="outline">
              View All Facilities
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <article
                  key={facility.title}
                  className="flex items-center gap-3 rounded-lg border border-[#DDEAF3] bg-white p-4 shadow-sm"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-sm font-black text-[#061A2E]">
                    {facilityLabels[facility.title] || facility.title}
                  </h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Applications"
            title="Apply Online Without the Paperwork"
            description="Choose the right form, submit your details, and the TRIC team will contact you with the next step."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {applicationChoices.map((choice) => (
              <Link
                key={choice.id}
                href={choice.href}
                className="focus-ring group rounded-lg border border-[#DDEAF3] bg-[#F8FCFF] p-5 transition hover:border-[#00B4D8]/60 hover:bg-[#EAF8FF]"
              >
                <p className="text-lg font-black text-[#061A2E]">
                  {choice.title}
                </p>
                <p className="mt-3 inline-flex items-center gap-2 text-sm font-black text-[#0077B6]">
                  {choice.cta}
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-0.5"
                  />
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-lg border border-[#DDEAF3] bg-[#EAF8FF] p-5 md:flex-row md:items-center">
            <p className="max-w-2xl text-sm font-bold leading-6 text-[#061A2E]">
              Not sure which form to choose? Contact TRIC and our team will
              guide you.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppCTA>WhatsApp TRIC</WhatsAppCTA>
              <ButtonLink
                href={`tel:${academy.phone.replaceAll(" ", "")}`}
                variant="outline"
              >
                Call Now
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F5F7FA]">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader
              eyebrow="Location"
              title="Visit TRIC Sports Academy"
              description="Open Tuesday – Sunday from 5:30 AM to 7:00 PM."
            />
            <div className="mt-8">
              <TimingsCard />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={academy.directionsUrl} variant="outline">
                Get Directions
              </ButtonLink>
              <WhatsAppCTA />
              <ButtonLink
                href={`tel:${academy.phone.replaceAll(" ", "")}`}
                variant="outline"
              >
                Call Now
              </ButtonLink>
            </div>
          </div>
          <MapPlaceholder />
        </div>
      </section>

      <CTASection description="Choose the right program and apply online today." />
    </>
  );
}
