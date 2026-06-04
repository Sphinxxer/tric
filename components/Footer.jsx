import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { academy, navLinks, programs, socialLinks, timingRows } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#061A2E] text-white">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.7fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[#DDB648]/70 bg-[#061A2E]">
              <Image
                src="/images/tric-academy-logo.png"
                alt="TRIC Sports Academy logo"
                width={48}
                height={48}
                sizes="48px"
                className="size-12 object-cover"
              />
            </span>
            <div>
              <p className="font-black">{academy.name}</p>
              <p className="text-sm font-semibold text-cyan-100">
                Swimming academy in Tirupur
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
            Swimming classes, memberships, and hourly pool access with a 25m
            pool and clear application pathways.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold text-cyan-100">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} className="focus-ring rounded-md">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.16em] text-cyan-100">
            Quick Links
          </p>
          <div className="grid gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring rounded-md text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.16em] text-cyan-100">
            Programs
          </p>
          <div className="grid gap-2">
            {programs.map((program) => (
              <Link
                key={program.id}
                href={program.href}
                className="focus-ring rounded-md text-sm font-semibold text-slate-300 transition hover:text-white"
              >
                {program.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.16em] text-cyan-100">
            Contact & Timings
          </p>
          <div className="grid gap-3 text-sm text-slate-300">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-[#00B4D8]" size={18} />
              <span>{academy.address}</span>
            </p>
            <a
              href={`tel:${academy.phone.replaceAll(" ", "")}`}
              className="focus-ring flex gap-3 rounded-md transition hover:text-white"
            >
              <Phone className="mt-0.5 shrink-0 text-[#00B4D8]" size={18} />
              <span>{academy.phone}</span>
            </a>
            <a
              href={`mailto:${academy.email}`}
              className="focus-ring flex gap-3 rounded-md transition hover:text-white"
            >
              <Mail className="mt-0.5 shrink-0 text-[#00B4D8]" size={18} />
              <span>{academy.email}</span>
            </a>
            {timingRows.map((row) => (
              <p key={row.day} className="font-semibold">
                {row.day}: {row.time}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="container-shell text-sm text-slate-400">
          © {new Date().getFullYear()} {academy.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
