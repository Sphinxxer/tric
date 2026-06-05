import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ProgramCard({ program }) {
  const Icon = program.icon;

  return (
    <article className="premium-card flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 text-[#061A2E] transition duration-200 hover:-translate-y-1 hover:border-[#00B4D8]/60 hover:shadow-xl">
      {Icon ? (
        <div className="grid size-12 place-items-center rounded-md bg-[#EAF8FF] text-[#0077B6]">
          <Icon size={24} />
        </div>
      ) : null}
      <p className="mt-5 w-fit rounded-md bg-[#EAF8FF] px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#0077B6]">
        {program.type}
      </p>
      <h3 className="mt-4 text-2xl font-black leading-tight text-[#061A2E]">
        {program.title}
      </h3>
      <p className="mt-4 leading-7 text-[#334155]">
        {program.description}
      </p>
      <p className="mt-5 rounded-md border border-[#BFEFFF] bg-[#EAF8FF] px-3 py-2 text-sm font-extrabold leading-6 text-[#061A2E]">
        {program.microcopy}
      </p>
      <ul className="mt-6 grid gap-3">
        {program.bestFor.map((item) => (
          <li key={item} className="flex gap-3 text-sm font-bold text-[#334155]">
            <CheckCircle2 className="mt-0.5 shrink-0 text-[#0077B6]" size={18} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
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
}
