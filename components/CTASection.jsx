import ButtonLink from "@/components/ButtonLink";

export default function CTASection({
  eyebrow = "Apply online",
  title = "Start Your Swimming Journey at TRIC",
  description = "Choose the right program and submit your application online. The team will guide you through the next step.",
}) {
  return (
    <section className="navy-gradient py-16 text-white md:py-20">
      <div className="container-shell">
        <div className="grid gap-8 rounded-lg border border-white/12 bg-white/8 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-cyan-100">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              {description}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
            <ButtonLink href="/login?redirect=/apply/summer" variant="light">
              Apply for Summer Class
            </ButtonLink>
            <ButtonLink href="/login?redirect=/apply/membership" variant="secondary">
              Apply for Membership
            </ButtonLink>
            <ButtonLink href="/login?redirect=/apply/hourly" variant="secondary">
              Enquire for Hourly Access
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
